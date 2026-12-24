<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class SetupTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_database_can_be_seeded_more_than_once(): void
    {
        $this->seed(DatabaseSeeder::class);

        $count = User::count();

        $this->assertTrue(User::firstWhere('email', 'superadmin@example.com')->isSuperAdmin());

        $this->seed(DatabaseSeeder::class);

        $this->assertSame($count, User::count());
        $this->assertSame(3, Role::count());
        $this->assertSame(count(config('access.permissions')), Permission::count());
    }

    public function test_seeding_keeps_the_changes_that_were_made_in_the_admin_panel(): void
    {
        Role::findByName('member')->revokePermissionTo('settings.view');

        config([
            'access.permissions' => [...config('access.permissions'), 'report.view'],
            'access.roles.member' => [...config('access.roles.member'), 'report.view'],
        ]);

        $this->seed(RolePermissionSeeder::class);

        $role = Role::findByName('member');

        $this->assertFalse($role->hasPermissionTo('settings.view'));
        $this->assertTrue($role->hasPermissionTo('report.view'), 'New permissions are added to the role.');
    }

    public function test_demo_accounts_are_not_created_on_production(): void
    {
        $this->app->detectEnvironment(fn (): string => 'production');

        $this->artisan('db:seed', ['--force' => true])->assertSuccessful();

        $this->assertSame(0, User::count());
    }

    public function test_a_super_admin_can_be_created(): void
    {
        $this->artisan('user:create-super-admin', ['--name' => 'Jane Doe', '--email' => 'Jane@example.com'])
            ->expectsQuestion('Password', 'correct-Horse-battery-1')
            ->assertSuccessful();

        $user = User::firstWhere('email', 'jane@example.com');

        $this->assertTrue($user->isSuperAdmin());
        $this->assertTrue($user->hasVerifiedEmail());
        $this->assertTrue(Hash::check('correct-Horse-battery-1', $user->password));

        $this->artisan('user:create-super-admin', ['--name' => 'Jane Doe', '--email' => 'jane@example.com'])
            ->expectsQuestion('Password', 'correct-Horse-battery-1')
            ->assertFailed();
    }
}
