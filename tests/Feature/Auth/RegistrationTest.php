<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Notification;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    private const VALID = [
        'name' => 'John Doe',
        'email' => 'john@example.com',
        'password' => 'correct-Horse-battery-1',
        'password_confirmation' => 'correct-Horse-battery-1',
    ];

    public function test_new_users_get_the_default_role(): void
    {
        Notification::fake();

        $this->post('/register', self::VALID)->assertRedirect('/home');

        $user = User::firstWhere('email', 'john@example.com');

        $this->assertAuthenticatedAs($user);
        $this->assertSame(['member'], $user->getRoleNames()->all());
        $this->get('/home')->assertRedirect('/dashboard');
        $this->get('/dashboard')->assertOk();
        Notification::assertSentTo($user, VerifyEmail::class);
    }

    public function test_visitors_cannot_choose_their_own_role(): void
    {
        $this->post('/register', [...self::VALID, 'role' => 'super-admin', 'roles' => ['super-admin'], 'email_verified_at' => now()]);

        $user = User::firstWhere('email', 'john@example.com');

        $this->assertSame(['member'], $user->getRoleNames()->all());
        $this->assertNull($user->email_verified_at);
    }

    public function test_an_email_address_can_only_be_used_once(): void
    {
        User::factory()->create(['email' => 'john@example.com']);

        $this->post('/register', [...self::VALID, 'email' => 'JOHN@example.com'])->assertSessionHasErrors('email');

        $this->assertGuest();
    }

    public function test_registrations_are_limited(): void
    {
        foreach (range(1, 10) as $attempt) {
            $this->post('/register', [])->assertSessionHasErrors('email');
        }

        $this->post('/register', self::VALID)->assertTooManyRequests();
    }
}
