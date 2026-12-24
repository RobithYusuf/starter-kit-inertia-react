<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Date;
use Inertia\Testing\AssertableInertia;
use PragmaRX\Google2FA\Google2FA;
use Tests\TestCase;

class TwoFactorAuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_can_only_be_managed_after_confirming_the_password(): void
    {
        $this->actingAs($this->member());

        $this->post('/user/two-factor-authentication')->assertRedirect('/user/confirm-password');
        $this->getJson('/user/two-factor-recovery-codes')->assertStatus(423);

        $this->postJson('/user/confirm-password', ['password' => 'wrong'])->assertJsonValidationErrorFor('password');
        $this->getJson('/user/confirmed-password-status')->assertExactJson(['confirmed' => false]);

        $this->postJson('/user/confirm-password', ['password' => 'password'])->assertCreated();
        $this->getJson('/user/confirmed-password-status')->assertExactJson(['confirmed' => true]);
    }

    public function test_it_only_takes_effect_after_it_was_confirmed_with_a_code(): void
    {
        $user = $this->member();

        $this->actingAs($user)->withSession(['auth.password_confirmed_at' => Date::now()->unix()]);

        $this->assertTwoFactorProps(enabled: false, pending: false);

        $this->post('/user/two-factor-authentication');
        $this->assertTwoFactorProps(enabled: false, pending: true);

        $this->post('/user/confirmed-two-factor-authentication', ['code' => '000000'])
            ->assertSessionHasErrorsIn('confirmTwoFactorAuthentication', 'code');
        $this->assertTwoFactorProps(enabled: false, pending: true);

        $this->getJson('/user/two-factor-qr-code')->assertOk()->assertJsonStructure(['svg']);
        $this->post('/user/confirmed-two-factor-authentication', ['code' => $this->currentCode($user)])
            ->assertSessionHasNoErrors();
        $this->assertTwoFactorProps(enabled: true, pending: false);
        $this->getJson('/user/two-factor-recovery-codes')->assertOk()->assertJsonCount(8);

        $this->delete('/user/two-factor-authentication');
        $this->assertTwoFactorProps(enabled: false, pending: false);
    }

    public function test_users_need_a_code_to_log_in(): void
    {
        $user = $this->userWithTwoFactor();

        $this->post('/login', ['email' => $user->email, 'password' => 'password'])->assertRedirect('/two-factor-challenge');
        $this->assertGuest();

        $this->get('/two-factor-challenge')
            ->assertInertia(fn (AssertableInertia $page) => $page->component('Auth/TwoFactorChallenge'));

        $this->post('/two-factor-challenge', ['code' => '000000'])->assertSessionHasErrors('code');
        $this->assertGuest();

        $this->post('/two-factor-challenge', ['code' => $this->currentCode($user)])->assertRedirect('/home');
        $this->assertAuthenticatedAs($user);
    }

    public function test_a_recovery_code_works_only_once(): void
    {
        $user = $this->userWithTwoFactor();
        $code = $user->recoveryCodes()[0];

        $this->post('/login', ['email' => $user->email, 'password' => 'password']);
        $this->post('/two-factor-challenge', ['recovery_code' => $code])->assertRedirect('/home');
        $this->assertAuthenticatedAs($user);

        $this->post('/logout');

        $this->post('/login', ['email' => $user->email, 'password' => 'password']);
        $this->post('/two-factor-challenge', ['recovery_code' => $code])->assertSessionHasErrors('recovery_code');
        $this->assertGuest();
    }

    private function userWithTwoFactor(): User
    {
        $user = $this->member();

        $this->actingAs($user)->withSession(['auth.password_confirmed_at' => Date::now()->unix()]);
        $this->post('/user/two-factor-authentication');
        $user->refresh()->forceFill(['two_factor_confirmed_at' => now()])->save();
        $this->post('/logout');

        return $user;
    }

    private function currentCode(User $user): string
    {
        return app(Google2FA::class)->getCurrentOtp(decrypt($user->refresh()->two_factor_secret));
    }

    private function assertTwoFactorProps(bool $enabled, bool $pending): void
    {
        $this->get('/profile')->assertInertia(fn (AssertableInertia $page) => $page
            ->where('twoFactor', ['enabled' => $enabled, 'pending' => $pending]));
    }
}
