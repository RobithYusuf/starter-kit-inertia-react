<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class RoleManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_roles_can_be_searched(): void
    {
        $this->actingAs($this->superAdmin());

        $this->get('/admin/roles')->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Dashboard/Admin/Roles/Index')
            ->has('roles.data', 3));

        $this->get('/admin/roles?search=admin')->assertInertia(fn (AssertableInertia $page) => $page
            ->has('roles.data', 2)
            ->where('roles.data.1.name', 'super-admin')
            ->where('roles.data.1.users_count', 1));
    }

    public function test_a_role_can_be_created_updated_and_deleted(): void
    {
        $this->actingAs($this->superAdmin());

        $this->get('/admin/roles/create')->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Dashboard/Admin/Roles/Create')
            ->has('permissionGroups.user', 4));

        $this->post('/admin/roles', ['name' => 'Not Valid!'])->assertSessionHasErrors('name');
        $this->post('/admin/roles', ['name' => 'editor', 'permissions' => ['unknown']])->assertSessionHasErrors('permissions.0');
        $this->post('/admin/roles', ['name' => 'editor', 'permissions' => ['user.view']])->assertRedirect('/admin/roles');

        $role = Role::findByName('editor');
        $this->assertSame(['user.view'], $role->permissions->pluck('name')->all());

        $this->get("/admin/roles/{$role->id}/edit")->assertInertia(fn (AssertableInertia $page) => $page
            ->where('role.permissions', ['user.view'])
            ->where('role.is_default', false));

        $this->put("/admin/roles/{$role->id}", ['name' => 'writer', 'permissions' => ['user.edit']])->assertRedirect('/admin/roles');

        $role = $role->fresh();
        $this->assertSame('writer', $role->name);
        $this->assertSame(['user.edit'], $role->permissions->pluck('name')->all());

        $user = User::factory()->withRole('writer')->create();
        $this->delete("/admin/roles/{$role->id}")->assertSessionHas('error');
        $this->assertModelExists($role);

        $user->syncRoles('member');
        $this->delete("/admin/roles/{$role->id}")->assertSessionHas('success');
        $this->assertModelMissing($role);
    }

    public function test_default_roles_cannot_be_renamed_or_deleted(): void
    {
        $this->actingAs($this->superAdmin());

        foreach (['admin', 'member'] as $name) {
            $role = Role::findByName($name);

            $this->put("/admin/roles/{$role->id}", ['name' => 'renamed'])->assertSessionHasErrors('name');
            $this->delete("/admin/roles/{$role->id}")->assertSessionHas('error');
            $this->assertSame($name, $role->fresh()?->name);
        }
    }

    public function test_the_super_admin_role_cannot_be_modified(): void
    {
        $role = Role::findByName('super-admin');

        $this->actingAs($this->superAdmin());

        $this->put("/admin/roles/{$role->id}", ['name' => 'renamed'])->assertSessionHas('error');
        $this->delete("/admin/roles/{$role->id}")->assertSessionHas('error');

        $this->assertSame('super-admin', $role->fresh()?->name);
    }

    public function test_role_managers_cannot_grant_permissions_that_they_lack(): void
    {
        Role::create(['name' => 'role-manager'])->givePermissionTo('dashboard.admin', 'role.view', 'role.create', 'role.edit', 'role.delete');

        $this->actingAs(User::factory()->withRole('role-manager')->create());

        $this->get('/admin/roles/create')->assertInertia(fn (AssertableInertia $page) => $page
            ->has('permissionGroups', 2)
            ->missing('permissionGroups.user'));

        $this->post('/admin/roles', ['name' => 'editor', 'permissions' => ['user.delete']])->assertSessionHasErrors('permissions.0');
        $this->assertNull(Role::firstWhere('name', 'editor'));

        // The admin role has permissions that a role manager does not have.
        $admin = Role::findByName('admin');
        $this->put("/admin/roles/{$admin->id}", ['name' => 'admin', 'permissions' => []])->assertForbidden();
        $this->delete("/admin/roles/{$admin->id}")->assertForbidden();
    }
}
