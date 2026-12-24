<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Testing\TestResponse;
use Inertia\Testing\AssertableInertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Symfony\Component\HttpFoundation\Response;
use Tests\TestCase;

class PermissionManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_shows_which_role_has_which_permission(): void
    {
        $admin = Role::findByName('admin');
        $superAdmin = Role::findByName('super-admin');

        $this->actingAs($this->superAdmin())->get('/admin/permissions')->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Dashboard/Admin/Permissions/Index')
            ->has('roles', 3)
            ->where('permissionGroups.0.name', 'components')
            ->where('permissionGroups.0.permissions.0.name', 'components.view')
            ->where('permissionGroups.0.permissions.0.role_ids', [$admin->id, $superAdmin->id]));
    }

    public function test_a_permission_can_be_granted_and_revoked(): void
    {
        $role = Role::findByName('member');

        $this->actingAs($this->superAdmin());

        $this->toggle('user.view', 'member', true)->assertSessionHas('success');
        $this->assertTrue($role->fresh()->hasPermissionTo('user.view'));

        $this->toggle('user.view', 'member', false)->assertSessionHas('success');
        $this->assertFalse($role->fresh()->hasPermissionTo('user.view'));
    }

    public function test_the_super_admin_role_cannot_be_modified(): void
    {
        $this->actingAs($this->superAdmin());

        $this->toggle('user.view', 'super-admin', false)->assertSessionHas('error');
    }

    public function test_nobody_can_grant_a_permission_that_they_lack(): void
    {
        Role::create(['name' => 'role-manager'])->givePermissionTo('dashboard.admin', 'role.view', 'role.edit');
        Role::create(['name' => 'editor']);

        $this->actingAs(User::factory()->withRole('role-manager')->create());

        $this->toggle('user.delete', 'editor', true)->assertForbidden();
        $this->toggle('user.delete', 'role-manager', true)->assertForbidden();
        $this->toggle('role.view', 'admin', true)->assertForbidden();
        $this->toggle('role.view', 'editor', true)->assertSessionHas('success');
    }

    public function test_custom_permissions_can_be_created_and_deleted(): void
    {
        $this->actingAs($this->superAdmin());

        foreach (['report', 'Report.View', 'user.view'] as $name) {
            $this->post('/admin/permissions', ['name' => $name])->assertSessionHasErrors('name');
        }

        $this->post('/admin/permissions', ['name' => 'report.view', 'roles' => ['super-admin']])->assertSessionHasErrors('roles.0');
        $this->post('/admin/permissions', ['name' => 'report.view', 'roles' => ['admin']])->assertRedirect('/admin/permissions');

        $this->assertTrue($this->admin()->can('report.view'));

        $this->delete('/admin/permissions/'.Permission::findByName('report.view')->id)->assertSessionHas('success');
        $this->assertNull(Permission::firstWhere('name', 'report.view'));
    }

    public function test_permissions_that_the_application_uses_cannot_be_deleted(): void
    {
        $permission = Permission::findByName('user.view');

        $this->actingAs($this->superAdmin())->delete("/admin/permissions/{$permission->id}")->assertSessionHas('error');

        $this->assertModelExists($permission);
    }

    /**
     * @return TestResponse<Response>
     */
    private function toggle(string $permission, string $role, bool $enabled)
    {
        return $this->put('/admin/permissions/toggle', [
            'permission_id' => Permission::findByName($permission)->id,
            'role_id' => Role::findByName($role)->id,
            'enabled' => $enabled,
        ]);
    }
}
