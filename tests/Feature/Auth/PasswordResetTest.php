<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class PasswordResetTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_form_does_not_reveal_which_emails_are_registered(): void
    {
        Notification::fake();

        $user = User::factory()->create();

        foreach ([$user->email, 'unknown@example.com'] as $email) {
            $this->from('/forgot-password')
                ->post('/forgot-password', ['email' => $email])
                ->assertRedirect('/forgot-password')
                ->assertSessionHasNoErrors()
                ->assertSessionHas('status', __('passwords.sent'));
        }

        Notification::assertSentTo($user, ResetPassword::class);
        Notification::assertCount(1);
    }

    public function test_the_password_can_be_reset_with_the_link(): void
    {
        Notification::fake();

        $user = User::factory()->create();

        $this->post('/forgot-password', ['email' => $user->email]);

        $token = Notification::sent($user, ResetPassword::class)->first()->token;

        $this->get(route('password.reset', ['token' => $token, 'email' => $user->email]))
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Auth/ResetPassword')
                ->where('token', $token)
                ->where('email', $user->email));

        $credentials = [
            'email' => $user->email,
            'password' => 'correct-Horse-battery-1',
            'password_confirmation' => 'correct-Horse-battery-1',
        ];

        $this->post('/reset-password', [...$credentials, 'token' => 'invalid'])->assertSessionHasErrors('email');
        $this->post('/reset-password', [...$credentials, 'token' => $token])->assertRedirect('/login');

        $this->assertTrue(Hash::check('correct-Horse-battery-1', $user->fresh()->password));
    }
}
