<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Route;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class HomeTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_welcome_page_can_be_opened(): void
    {
        $this->get('/')->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Welcome')
            ->where('canRegister', true)
            ->where('app.name', config('app.name')));
    }

    public function test_users_without_permissions_do_not_end_up_on_a_forbidden_page(): void
    {
        $this->actingAs(User::factory()->create())->get('/home')->assertRedirect('/');
        $this->get('/')->assertOk();
    }

    public function test_only_the_necessary_user_data_is_shared(): void
    {
        $user = $this->member();

        $this->actingAs($user)->get('/dashboard')->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Dashboard/Member/Index')
            ->where('auth.user', [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'avatar' => null,
                'is_super_admin' => false,
                'roles' => ['member'],
                'permissions' => $user->getAllPermissions()->pluck('name')->all(),
            ]));
    }

    public function test_flash_messages_survive_the_redirect_to_the_dashboard(): void
    {
        Route::get('/save', fn () => to_route('home')->with('success', 'Saved!'))->middleware('web');

        $this->actingAs($this->member())->get('/save')->assertRedirect('/home');
        $this->get('/home')->assertRedirect('/dashboard');
        $this->get('/dashboard')->assertInertia(fn (AssertableInertia $page) => $page->hasFlash('success', 'Saved!'));
        $this->get('/dashboard')->assertInertia(fn (AssertableInertia $page) => $page->missingFlash('success'));
    }
}
