<?php

namespace Tests;

use App\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\TestCase as BaseTestCase;

abstract class TestCase extends BaseTestCase
{
    /**
     * Tests that use RefreshDatabase start with the roles and permissions.
     */
    protected string $seeder = RolePermissionSeeder::class;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
    }

    protected function superAdmin(): User
    {
        return User::factory()->withRole('super-admin')->create();
    }

    protected function admin(): User
    {
        return User::factory()->withRole('admin')->create();
    }

    protected function member(): User
    {
        return User::factory()->withRole('member')->create();
    }
}
