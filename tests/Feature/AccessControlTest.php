<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\DataProvider;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

/**
 * Every permission must be enforced on the server, not only in the interface.
 */
class AccessControlTest extends TestCase
{
    use RefreshDatabase;

    #[DataProvider('protectedRoutes')]
    public function test_routes_require_their_permission(string $method, string $url, string $permission): void
    {
        $target = $this->member();
        $role = Role::create(['name' => 'unused']);
        $url = strtr($url, ['{user}' => $target->id, '{role}' => $role->id]);

        // Has every permission, except the required one.
        $almost = Role::create(['name' => 'almost'])
            ->syncPermissions(array_diff(config('access.permissions'), [$permission]));

        $this->actingAs(User::factory()->withRole($almost->name)->create())
            ->call($method, $url)
            ->assertForbidden();

        $almost->givePermissionTo($permission);

        $status = $this->actingAs(User::factory()->withRole($almost->name)->create())
            ->call($method, $url)
            ->status();

        $this->assertContains($status, [200, 302], "{$method} {$url} should be allowed with {$permission}");
    }

    /**
     * @return array<string, array{string, string, string}>
     */
    public static function protectedRoutes(): array
    {
        $routes = [
            ['GET', '/dashboard', 'dashboard.member'],
            ['GET', '/settings', 'settings.view'],
            ['GET', '/profile', 'profile.view'],
            ['PUT', '/profile', 'profile.edit'],
            ['PUT', '/profile/password', 'profile.edit'],
            ['GET', '/sessions', 'sessions.view'],
            ['DELETE', '/sessions', 'sessions.revoke'],
            ['GET', '/admin/dashboard', 'dashboard.admin'],
            ['GET', '/admin/components', 'components.view'],
            ['GET', '/admin/components', 'dashboard.admin'],
            ['GET', '/admin/users', 'user.view'],
            ['GET', '/admin/users', 'dashboard.admin'],
            ['GET', '/admin/users/create', 'user.create'],
            ['POST', '/admin/users', 'user.create'],
            ['GET', '/admin/users/{user}/edit', 'user.edit'],
            ['PUT', '/admin/users/{user}', 'user.edit'],
            ['DELETE', '/admin/users/{user}', 'user.delete'],
            ['GET', '/admin/roles', 'role.view'],
            ['GET', '/admin/roles/create', 'role.create'],
            ['POST', '/admin/roles', 'role.create'],
            ['GET', '/admin/roles/{role}/edit', 'role.edit'],
            ['PUT', '/admin/roles/{role}', 'role.edit'],
            ['DELETE', '/admin/roles/{role}', 'role.delete'],
            ['GET', '/admin/permissions', 'role.view'],
            ['PUT', '/admin/permissions/toggle', 'role.edit'],
        ];

        return array_combine(array_map(fn (array $route): string => implode(' ', $route), $routes), $routes);
    }

    public function test_members_cannot_open_the_admin_panel(): void
    {
        $this->actingAs($this->member());

        foreach (['dashboard', 'users', 'users/create', 'roles', 'permissions', 'permissions/create', 'components'] as $page) {
            $this->get("/admin/{$page}")->assertForbidden();
        }
    }

    public function test_only_super_admins_can_create_and_delete_permissions(): void
    {
        $role = Role::create(['name' => 'everything'])->syncPermissions(config('access.permissions'));

        $this->actingAs(User::factory()->withRole($role->name)->create());

        $this->get('/admin/permissions/create')->assertForbidden();
        $this->post('/admin/permissions', ['name' => 'report.view'])->assertForbidden();
        $this->delete('/admin/permissions/1')->assertForbidden();

        $this->actingAs($this->superAdmin())->get('/admin/permissions/create')->assertOk();
    }
}
