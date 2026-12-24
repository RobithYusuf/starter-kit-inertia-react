<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SaveUserRequest;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    private const SORTABLE_FIELDS = ['name', 'email', 'is_active', 'created_at'];

    public function index(Request $request): Response
    {
        $search = $this->queryValue($request, 'search');
        $role = $this->queryValue($request, 'role');
        $status = $this->queryValue($request, 'status');
        $sortField = $this->queryValue($request, 'sort_field');
        $sortField = in_array($sortField, self::SORTABLE_FIELDS, true) ? $sortField : 'created_at';
        $sortOrder = $this->queryValue($request, 'sort_order') === 'asc' ? 'asc' : 'desc';
        $perPage = $this->perPage($request);

        $actor = $request->user();

        $users = User::query()
            ->with(['roles.permissions', 'permissions'])
            ->when($search !== '', fn (Builder $query) => $query->where(fn (Builder $query) => $query
                ->whereLike('name', "%{$search}%")
                ->orWhereLike('email', "%{$search}%")))
            ->when($role !== '', fn (Builder $query) => $query->whereRelation('roles', 'name', '=', $role))
            ->when(in_array($status, ['active', 'inactive'], true), fn (Builder $query) => $query->where('is_active', $status === 'active'))
            ->orderBy($sortField, $sortOrder)
            ->orderBy('id', $sortOrder)
            ->paginate($perPage)
            ->withQueryString()
            ->through(fn (User $user): array => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->roles->first()?->name,
                'is_active' => $user->is_active,
                'created_at' => $user->created_at?->toIso8601String(),
                'can' => [
                    'update' => $actor->can('update', $user),
                    'delete' => $actor->can('delete', $user) && $this->deletionError($actor, $user) === null,
                ],
            ]);

        return Inertia::render('Dashboard/Admin/Users/Index', [
            'users' => $users,
            'filters' => [
                'search' => $search,
                'role' => $role,
                'status' => $status,
                'sort_field' => $sortField,
                'sort_order' => $sortOrder,
                'per_page' => $perPage,
            ],
            'availableRoles' => Role::orderBy('name')->pluck('name'),
            'perPageOptions' => self::PER_PAGE_OPTIONS,
        ]);
    }

    public function create(Request $request): Response
    {
        return Inertia::render('Dashboard/Admin/Users/Create', [
            'availableRoles' => $this->assignableRoles($request->user()),
            'defaultRole' => config('access.default_role'),
        ]);
    }

    public function store(SaveUserRequest $request): RedirectResponse
    {
        $validated = $request->safe();

        DB::transaction(function () use ($validated): void {
            $user = User::create($validated->only(['name', 'email', 'password', 'is_active']));
            $user->assignRole($validated['role']);
        });

        return redirect()->route('admin.users.index')->with('success', __('User created successfully.'));
    }

    public function edit(Request $request, User $user): Response
    {
        $isSelf = $user->is($request->user());

        return Inertia::render('Dashboard/Admin/Users/Edit', [
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->getRoleNames()->first(),
                'is_active' => $user->is_active,
                'is_self' => $isSelf,
            ],
            'availableRoles' => $isSelf ? $user->getRoleNames() : $this->assignableRoles($request->user()),
        ]);
    }

    public function update(SaveUserRequest $request, User $user): RedirectResponse
    {
        $validated = $request->safe();

        DB::transaction(function () use ($validated, $user): void {
            $user->fill($validated->only(['name', 'email', 'is_active']));

            if (filled($validated['password'] ?? null)) {
                $user->password = $validated['password'];
            }

            if ($user->isDirty('email')) {
                $user->email_verified_at = null;
            }

            $user->save();
            $user->syncRoles($validated['role']);
        });

        return redirect()->route('admin.users.index')->with('success', __('User updated successfully.'));
    }

    public function destroy(Request $request, User $user): RedirectResponse
    {
        if ($error = $this->deletionError($request->user(), $user)) {
            return back()->with('error', $error);
        }

        $user->delete();

        return redirect()->route('admin.users.index')->with('success', __('User deleted successfully.'));
    }

    /**
     * Rules that apply to everyone, including super admins (who bypass the policy).
     */
    private function deletionError(User $actor, User $user): ?string
    {
        return match (true) {
            $user->is($actor) => __('You cannot delete your own account.'),
            $user->isSuperAdmin() => __('Super admin accounts cannot be deleted.'),
            default => null,
        };
    }

    /**
     * @return array<int, string>
     */
    private function assignableRoles(User $actor): array
    {
        return Role::with('permissions')
            ->orderBy('name')
            ->get()
            ->filter(fn (Role $role): bool => $actor->outranksRole($role))
            ->pluck('name')
            ->values()
            ->all();
    }
}
