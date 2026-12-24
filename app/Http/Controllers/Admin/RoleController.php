<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SaveRoleRequest;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    public function index(Request $request): Response
    {
        $search = $this->queryValue($request, 'search');
        $actor = $request->user();

        $roles = Role::query()
            ->with('permissions')
            ->withCount('users')
            ->when($search !== '', fn (Builder $query) => $query->whereLike('name', "%{$search}%"))
            ->orderBy('name')
            ->paginate($this->perPage($request))
            ->withQueryString()
            ->through(fn (Role $role): array => [
                'id' => $role->id,
                'name' => $role->name,
                'is_super_admin' => $this->isSuperAdminRole($role),
                'permissions_count' => $role->permissions->count(),
                'users_count' => $role->users_count,
                'can' => [
                    'update' => $actor->can('update', $role),
                    'delete' => $actor->can('delete', $role) && ! $this->isDefaultRole($role),
                ],
            ]);

        return Inertia::render('Dashboard/Admin/Roles/Index', [
            'roles' => $roles,
            'filters' => ['search' => $search],
        ]);
    }

    public function create(Request $request): Response
    {
        return Inertia::render('Dashboard/Admin/Roles/Create', [
            'permissionGroups' => $this->grantablePermissions($request),
        ]);
    }

    public function store(SaveRoleRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request): void {
            Role::create(['name' => $request->validated('name')])
                ->syncPermissions($request->validated('permissions', []));
        });

        return redirect()->route('admin.roles.index')->with('success', __('Role created successfully.'));
    }

    public function edit(Request $request, Role $role): Response
    {
        return Inertia::render('Dashboard/Admin/Roles/Edit', [
            'role' => [
                'id' => $role->id,
                'name' => $role->name,
                'is_super_admin' => $this->isSuperAdminRole($role),
                'is_default' => $this->isDefaultRole($role),
                'permissions' => $role->permissions->pluck('name'),
            ],
            'permissionGroups' => $this->grantablePermissions($request),
        ]);
    }

    public function update(SaveRoleRequest $request, Role $role): RedirectResponse
    {
        if ($this->isSuperAdminRole($role)) {
            return back()->with('error', __('The super admin role cannot be modified.'));
        }

        if ($this->isDefaultRole($role) && $request->validated('name') !== $role->name) {
            return back()->withErrors(['name' => __('Default roles cannot be renamed.')]);
        }

        DB::transaction(function () use ($request, $role): void {
            $role->update(['name' => $request->validated('name')]);
            $role->syncPermissions($request->validated('permissions', []));
        });

        return redirect()->route('admin.roles.index')->with('success', __('Role updated successfully.'));
    }

    public function destroy(Role $role): RedirectResponse
    {
        if ($this->isDefaultRole($role)) {
            return back()->with('error', __('Default roles cannot be deleted.'));
        }

        if ($role->users()->exists()) {
            return back()->with('error', __('A role that is still assigned to users cannot be deleted.'));
        }

        $role->delete();

        return redirect()->route('admin.roles.index')->with('success', __('Role deleted successfully.'));
    }

    private function isSuperAdminRole(Role $role): bool
    {
        return $role->name === config('access.super_admin_role');
    }

    /**
     * The application refers to these roles by name, so they must keep existing.
     */
    private function isDefaultRole(Role $role): bool
    {
        return $this->isSuperAdminRole($role)
            || $role->name === config('access.default_role')
            || array_key_exists($role->name, config('access.roles'));
    }

    /**
     * Permissions the current user may grant, grouped by module.
     *
     * @return Collection<array-key, Collection<int, array{id: int|string, name: string}>>
     */
    private function grantablePermissions(Request $request): Collection
    {
        return Permission::orderBy('name')
            ->get(['id', 'name', 'guard_name'])
            ->filter(fn (Permission $permission): bool => $request->user()->can($permission->name))
            ->map(fn (Permission $permission): array => ['id' => $permission->id, 'name' => $permission->name])
            ->groupBy(fn (array $permission): string => Str::before($permission['name'], '.'));
    }
}
