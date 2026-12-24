<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class LoginTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_login_page_can_be_opened(): void
    {
        $this->get('/login')
            ->assertOk()
            ->assertInertia(fn (AssertableInertia $page) => $page
                ->component('Auth/Login')
                ->where('canRegister', true)
                ->where('canResetPassword', true)
                ->where('auth.user', null));
    }

    public function test_users_are_sent_to_the_dashboard_that_matches_their_permissions(): void
    {
        foreach (['superAdmin' => 'admin.dashboard', 'admin' => 'admin.dashboard', 'member' => 'dashboard'] as $role => $dashboard) {
            $user = $this->{$role}();

            $this->post('/login', ['email' => $user->email, 'password' => 'password'])->assertRedirect('/home');
            $this->assertAuthenticatedAs($user);
            $this->get('/home')->assertRedirect(route($dashboard));
            $this->get(route($dashboard))->assertOk();

            $this->post('/logout')->assertRedirect('/');
            $this->assertGuest();
        }
    }

    public function test_the_email_address_is_not_case_sensitive(): void
    {
        $user = User::factory()->create(['email' => 'John@Example.com']);

        $this->assertSame('john@example.com', $user->email);

        $this->post('/login', ['email' => 'JOHN@example.com', 'password' => 'password']);

        $this->assertAuthenticatedAs($user);
    }

    public function test_unknown_emails_and_wrong_passwords_give_the_same_error(): void
    {
        $inactive = User::factory()->inactive()->create();

        foreach ([$this->member()->email, $inactive->email, 'unknown@example.com'] as $email) {
            $this->post('/login', ['email' => $email, 'password' => 'wrong'])
                ->assertSessionHasErrors(['email' => __('auth.failed')]);
        }

        $this->assertGuest();
    }

    public function test_deactivated_users_cannot_log_in(): void
    {
        $user = User::factory()->inactive()->create();

        $this->post('/login', ['email' => $user->email, 'password' => 'password'])
            ->assertSessionHasErrors(['email' => 'Your account has been deactivated.']);

        $this->assertGuest();
    }

    public function test_users_are_logged_out_when_they_are_deactivated(): void
    {
        $user = $this->member();

        $this->actingAs($user)->get('/dashboard')->assertOk();

        $user->update(['is_active' => false]);

        $this->get('/dashboard')->assertRedirect('/login');
        $this->assertGuest();
    }

    public function test_login_attempts_are_limited(): void
    {
        $user = $this->member();

        foreach (range(1, 5) as $attempt) {
            $this->post('/login', ['email' => $user->email, 'password' => 'wrong']);
        }

        $this->post('/login', ['email' => $user->email, 'password' => 'password'])->assertSessionHasErrors('email');
        $this->assertGuest();
    }

    public function test_logged_in_users_are_redirected_away_from_the_login_page(): void
    {
        $this->actingAs($this->admin())->get('/login')->assertRedirect('/home');
    }

    public function test_guests_are_redirected_to_the_login_page(): void
    {
        foreach (['/home', '/dashboard', '/admin/dashboard', '/profile', '/sessions', '/settings'] as $url) {
            $this->get($url)->assertRedirect('/login');
        }
    }
}
