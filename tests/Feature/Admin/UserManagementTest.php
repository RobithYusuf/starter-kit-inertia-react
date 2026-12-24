<?php

namespace Tests\Feature\Admin;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_users_can_be_filtered_and_sorted(): void
    {
        User::factory()->withRole('member')->create(['name' => 'Alice', 'email' => 'alice@example.com']);
        User::factory()->withRole('member')->inactive()->create(['name' => 'Bob', 'email' => 'bob@example.com']);

        $this->actingAs(User::factory()->withRole('admin')->create(['name' => 'Zoe', 'email' => 'zoe@example.org']));

        $this->assertSame(['Zoe', 'Bob', 'Alice'], $this->listedNames(['sort_field' => 'name', 'sort_order' => 'desc']));
        $this->assertSame(['Alice', 'Bob'], $this->listedNames(['search' => 'example.com', 'sort_field' => 'name', 'sort_order' => 'asc']));
        $this->assertSame(['Bob'], $this->listedNames(['search' => 'bOB', 'role' => 'member']));
        $this->assertSame([], $this->listedNames(['search' => 'example.com', 'role' => 'admin']));
        $this->assertSame(['Zoe'], $this->listedNames(['role' => 'admin']));
        $this->assertSame(['Bob'], $this->listedNames(['status' => 'inactive']));
    }

    public function test_invalid_filters_are_ignored(): void
    {
        $this->actingAs($this->admin());

        $this->get('/admin/users?'.http_build_query([
            'search' => ['array'],
            'role' => ['array'],
            'status' => 'unknown',
            'sort_field' => 'password',
            'sort_order' => 'desc; drop table users',
            'per_page' => 1000000,
            'page' => 'x',
        ]))->assertInertia(fn (AssertableInertia $page) => $page
            ->has('users.data', 1)
            ->where('filters', [
                'search' => '',
                'role' => '',
                'status' => 'unknown',
                'sort_field' => 'created_at',
                'sort_order' => 'desc',
                'per_page' => 10,
            ]));
    }

    public function test_sensitive_attributes_are_not_exposed(): void
    {
        $this->actingAs($this->admin())->get('/admin/users')->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Dashboard/Admin/Users/Index')
            ->has('users.data.0', fn (AssertableInertia $user) => $user
                ->hasAll('id', 'name', 'email', 'role', 'is_active', 'created_at', 'can')));
    }

    public function test_a_user_can_be_created(): void
    {
        $this->actingAs($this->admin());

        $this->get('/admin/users/create')->assertInertia(fn (AssertableInertia $page) => $page
            ->component('Dashboard/Admin/Users/Create')
            ->where('availableRoles', ['admin', 'member'])
            ->where('defaultRole', 'member'));

        $this->post('/admin/users', $this->input())->assertSessionHasNoErrors()->assertRedirect('/admin/users');

        $user = User::firstWhere('email', 'jane@example.com');

        $this->assertTrue($user->hasExactRoles('member'));
        $this->assertTrue(Hash::check('correct-Horse-battery-1', $user->password));
    }

    public function test_a_user_can_be_updated_without_changing_the_password(): void
    {
        $user = $this->member();
        $password = $user->password;

        $this->actingAs($this->admin())->get("/admin/users/{$user->id}/edit")->assertOk();
        $this->put("/admin/users/{$user->id}", $this->input([
            'password' => '',
            'password_confirmation' => '',
            'role' => 'admin',
            'is_active' => false,
        ]))->assertSessionHasNoErrors()->assertRedirect('/admin/users');

        $user = $user->fresh();

        $this->assertSame('jane@example.com', $user->email);
        $this->assertSame($password, $user->password);
        $this->assertTrue($user->hasExactRoles('admin'));
        $this->assertFalse($user->is_active);
        $this->assertNull($user->email_verified_at, 'A new email address has to be verified again.');
    }

    public function test_admins_cannot_give_out_more_access_than_they_have(): void
    {
        Role::create(['name' => 'role-manager'])->givePermissionTo('role.edit');

        $user = $this->member();

        $this->actingAs($this->admin());

        foreach (['super-admin', 'role-manager'] as $role) {
            $this->post('/admin/users', $this->input(['role' => $role]))->assertSessionHasErrors('role');
            $this->put("/admin/users/{$user->id}", $this->input(['role' => $role]))->assertSessionHasErrors('role');
        }

        $this->assertNull(User::firstWhere('email', 'jane@example.com'));
        $this->assertTrue($user->fresh()->hasExactRoles('member'));
    }

    public function test_admins_cannot_manage_super_admins(): void
    {
        $superAdmin = $this->superAdmin();

        $this->actingAs($this->admin());

        $this->get("/admin/users/{$superAdmin->id}/edit")->assertForbidden();
        $this->put("/admin/users/{$superAdmin->id}", $this->input())->assertForbidden();
        $this->delete("/admin/users/{$superAdmin->id}")->assertForbidden();

        $this->assertModelExists($superAdmin);
    }

    public function test_nobody_can_lock_themselves_out(): void
    {
        foreach ([$this->admin(), $this->superAdmin()] as $user) {
            $input = $this->input(['email' => $user->email, 'role' => $user->getRoleNames()->first()]);

            $this->actingAs($user);

            $this->put("/admin/users/{$user->id}", [...$input, 'role' => 'member'])->assertSessionHasErrors('role');
            $this->put("/admin/users/{$user->id}", [...$input, 'is_active' => false])->assertSessionHasErrors('is_active');
            $this->delete("/admin/users/{$user->id}")->assertSessionHas('error');

            $this->assertModelExists($user);
        }
    }

    public function test_a_user_can_be_deleted(): void
    {
        $user = $this->member();

        $this->actingAs($this->admin())->delete("/admin/users/{$user->id}")->assertRedirect('/admin/users');
        $this->assertModelMissing($user);

        $otherSuperAdmin = $this->superAdmin();

        $this->actingAs($this->superAdmin())->delete("/admin/users/{$otherSuperAdmin->id}")->assertSessionHas('error');
        $this->assertModelExists($otherSuperAdmin);
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function input(array $overrides = []): array
    {
        return [
            'name' => 'Jane Doe',
            'email' => 'Jane@example.com',
            'password' => 'correct-Horse-battery-1',
            'password_confirmation' => 'correct-Horse-battery-1',
            'role' => 'member',
            'is_active' => true,
            ...$overrides,
        ];
    }

    /**
     * @param  array<string, string>  $query
     * @return list<string>
     */
    private function listedNames(array $query): array
    {
        return array_column($this->get('/admin/users?'.http_build_query($query))->inertiaProps('users.data'), 'name');
    }
}
