<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class PermissionController extends Controller
{
    /**
     * Show the permission matrix.
     */
    public function index(Request $request): Response
    {
        $actor = $request->user();
        $roles = Role::with('permissions')->orderBy('name')->get();

        return Inertia::render('Dashboard/Admin/Permissions/Index', [
            'roles' => $roles->map(fn (Role $role): array => [
                'id' => $role->id,
                'name' => $role->name,
                'is_super_admin' => $this->isSuperAdminRole($role),
                'can_update' => ! $this->isSuperAdminRole($role) && $actor->can('update', $role),
            ]),
            'permissionGroups' => Permission::orderBy('name')
                ->get()
                ->groupBy(fn (Permission $permission): string => Str::before($permission->name, '.'))
                ->map(fn (Collection $permissions, string $group): array => [
                    'name' => $group,
                    'permissions' => $permissions->map(fn (Permission $permission): array => [
                        'id' => $permission->id,
                        'name' => $permission->name,
                        'can_grant' => $actor->can($permission->name),
                        'is_system' => $this->isSystemPermission($permission),
                        'role_ids' => $roles
                            ->filter(fn (Role $role): bool => $this->isSuperAdminRole($role)
                                || $role->permissions->contains('id', $permission->id))
                            ->pluck('id')
                            ->values(),
                    ])->values(),
                ])
                ->values(),
        ]);
    }

    /**
     * Grant a permission to a role, or revoke it.
     */
    public function toggle(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'permission_id' => ['required', 'integer', Rule::exists(Permission::class, 'id')],
            'role_id' => ['required', 'integer', Rule::exists(Role::class, 'id')],
            'enabled' => ['required', 'boolean'],
        ]);

        $permission = Permission::findOrFail($validated['permission_id']);
        $role = Role::with('permissions')->findOrFail($validated['role_id']);

        if ($this->isSuperAdminRole($role)) {
            return back()->with('error', __('The super admin role cannot be modified.'));
        }

        // Prevent privilege escalation, see RolePolicy.
        Gate::authorize('update', $role);
        Gate::authorize($permission->name);

        $replacements = ['permission' => $permission->name, 'role' => $role->name];

        if ($request->boolean('enabled')) {
            $role->givePermissionTo($permission);

            return back()->with('success', __(':permission granted to :role.', $replacements));
        }

        $role->revokePermissionTo($permission);

        return back()->with('success', __(':permission revoked from :role.', $replacements));
    }

    public function create(): Response
    {
        return Inertia::render('Dashboard/Admin/Permissions/Create', [
            'groups' => Permission::orderBy('name')
                ->pluck('name')
                ->map(fn (string $name): string => Str::before($name, '.'))
                ->unique()
                ->values(),
            'roles' => Role::where('name', '!=', config('access.super_admin_role'))->orderBy('name')->pluck('name'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', 'regex:/^[a-z]+(-[a-z]+)*\.[a-z]+(-[a-z]+)*$/', Rule::unique(Permission::class)],
            'roles' => ['array'],
            'roles.*' => ['string', Rule::exists(Role::class, 'name'), Rule::notIn([config('access.super_admin_role')])],
        ], [
            'name.regex' => __('The permission name must use the format module.action (e.g. report.view).'),
        ]);

        DB::transaction(function () use ($validated): void {
            Permission::create(['name' => $validated['name']])->syncRoles($validated['roles'] ?? []);
        });

        return redirect()->route('admin.permissions.index')->with('success', __('Permission created successfully.'));
    }

    public function destroy(Permission $permission): RedirectResponse
    {
        if ($this->isSystemPermission($permission)) {
            return back()->with('error', __('This permission is used by the application and cannot be deleted.'));
        }

        $permission->delete();

        return redirect()->route('admin.permissions.index')->with('success', __('Permission deleted successfully.'));
    }

    private function isSuperAdminRole(Role $role): bool
    {
        return $role->name === config('access.super_admin_role');
    }

    /**
     * Permissions listed in config/access.php are referenced by the code.
     */
    private function isSystemPermission(Permission $permission): bool
    {
        return in_array($permission->name, config('access.permissions'), true);
    }
}
