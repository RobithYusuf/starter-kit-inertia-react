<?php

namespace App\Policies;

use App\Models\User;

/**
 * Super admins never reach this policy, see AppServiceProvider.
 */
class UserPolicy
{
    public function viewAny(User $actor): bool
    {
        return $actor->can('user.view');
    }

    public function create(User $actor): bool
    {
        return $actor->can('user.create');
    }

    public function update(User $actor, User $user): bool
    {
        return $actor->can('user.edit') && $actor->outranks($user);
    }

    public function delete(User $actor, User $user): bool
    {
        return $actor->can('user.delete') && $actor->outranks($user);
    }
}
