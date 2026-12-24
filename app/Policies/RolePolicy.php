<?php

namespace App\Policies;

use App\Models\User;
use Spatie\Permission\Models\Role;

/**
 * Super admins never reach this policy, see AppServiceProvider.
 */
class RolePolicy
{
    public function viewAny(User $actor): bool
    {
        return $actor->can('role.view');
    }

    public function create(User $actor): bool
    {
        return $actor->can('role.create');
    }

    public function update(User $actor, Role $role): bool
    {
        return $actor->can('role.edit') && $actor->outranksRole($role);
    }

    public function delete(User $actor, Role $role): bool
    {
        return $actor->can('role.delete') && $actor->outranksRole($role);
    }
}
