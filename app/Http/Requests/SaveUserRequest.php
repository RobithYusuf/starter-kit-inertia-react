<?php

namespace App\Http\Requests;

use App\Models\User;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Spatie\Permission\Models\Role;

/**
 * Validates both creating and updating a user from the admin panel.
 * Authorization is handled by the UserPolicy, see routes/web.php.
 */
class SaveUserRequest extends FormRequest
{
    protected function prepareForValidation(): void
    {
        if (is_string($this->input('email'))) {
            $this->merge(['email' => Str::lower($this->input('email'))]);
        }
    }

    /**
     * @return array<string, array<int, ValidationRule|Closure|object|string>>
     */
    public function rules(): array
    {
        $user = $this->managedUser();

        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique(User::class)->ignore($user)],
            'password' => [$user ? 'nullable' : 'required', 'string', Password::defaults(), 'confirmed'],
            'role' => ['required', 'string', Rule::exists(Role::class, 'name'), $this->roleIsAssignable(...)],
            'is_active' => ['required', 'boolean', $this->statusIsChangeable(...)],
        ];
    }

    /**
     * Prevent privilege escalation: nobody can hand out a role that is more
     * powerful than their own, or change their own role.
     */
    private function roleIsAssignable(string $attribute, mixed $value, Closure $fail): void
    {
        $role = is_string($value) ? Role::with('permissions')->firstWhere('name', $value) : null;

        if (! $role) {
            return;
        }

        if ($this->isEditingSelf()) {
            if (! $this->user()->hasRole($role)) {
                $fail(__('You cannot change your own role.'));
            }

            return;
        }

        if (! $this->user()->outranksRole($role)) {
            $fail(__('You are not allowed to assign this role.'));
        }
    }

    private function statusIsChangeable(string $attribute, mixed $value, Closure $fail): void
    {
        if ($this->isEditingSelf() && ! $this->boolean('is_active')) {
            $fail(__('You cannot deactivate your own account.'));
        }
    }

    private function isEditingSelf(): bool
    {
        return $this->managedUser()?->is($this->user()) ?? false;
    }

    private function managedUser(): ?User
    {
        $user = $this->route('user');

        return $user instanceof User ? $user : null;
    }
}
