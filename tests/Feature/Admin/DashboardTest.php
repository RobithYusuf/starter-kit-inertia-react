<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_shows_statistics_and_recent_users(): void
    {
        $this->travel(-60)->days();
        User::factory(3)->withRole('member')->create();
        User::factory()->inactive()->unverified()->create();
        $this->travelBack();

        $admin = $this->admin();

        $this->actingAs($admin)->get('/admin/dashboard')->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Dashboard/Admin/Index')
            ->where('stats', ['total_users' => 5, 'active_users' => 4, 'verified_users' => 4, 'new_users' => 1])
            ->has('recentUsers', 5)
            ->has('recentUsers.0', fn (AssertableInertia $user) => $user
                ->where('id', $admin->id)
                ->where('role', 'admin')
                ->hasAll('name', 'email', 'created_at')));
    }
}
