<?php

namespace Tests\Feature;

use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class ProfileTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_profile_page_can_be_opened(): void
    {
        $user = $this->member();

        $this->actingAs($user)->get('/profile')->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Dashboard/Profile/Edit')
            ->where('profile.email', $user->email)
            ->where('profile.role', 'member')
            ->where('profile.email_verified', true));
    }

    public function test_the_name_can_be_changed(): void
    {
        Notification::fake();

        $user = $this->member();

        $this->actingAs($user)
            ->put('/profile', ['name' => 'New Name', 'email' => $user->email, 'is_active' => false, 'role' => 'admin'])
            ->assertSessionHas('success');

        $user = $user->fresh();

        $this->assertSame('New Name', $user->name);
        $this->assertTrue($user->is_active);
        $this->assertTrue($user->hasExactRoles('member'));
        $this->assertTrue($user->hasVerifiedEmail());
        Notification::assertNothingSent();
    }

    public function test_a_new_email_address_has_to_be_verified(): void
    {
        Notification::fake();

        $user = $this->member();

        $this->actingAs($user)->put('/profile', ['name' => $user->name, 'email' => 'New@example.com'])->assertSessionHasNoErrors();

        $user = $user->fresh();

        $this->assertSame('new@example.com', $user->email);
        $this->assertFalse($user->hasVerifiedEmail());
        Notification::assertSentTo($user, VerifyEmail::class);
    }

    public function test_the_current_password_is_required_to_change_it(): void
    {
        $user = $this->member();
        $input = ['password' => 'correct-Horse-battery-1', 'password_confirmation' => 'correct-Horse-battery-1'];

        $this->actingAs($user)
            ->put('/profile/password', [...$input, 'current_password' => 'wrong'])
            ->assertSessionHasErrors('current_password');

        $this->put('/profile/password', [...$input, 'current_password' => 'password'])
            ->assertSessionHasNoErrors()
            ->assertSessionHas('success');

        $this->assertTrue(Hash::check('correct-Horse-battery-1', $user->fresh()->password));
        $this->get('/profile')->assertOk();
    }
}
