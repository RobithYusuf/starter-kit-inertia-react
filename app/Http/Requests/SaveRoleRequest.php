<?php

namespace App\Http\Requests;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

/**
 * Validates both creating and updating a role from the admin panel.
 * Authorization is handled by the RolePolicy, see routes/web.php.
 */
class SaveRoleRequest extends FormRequest
{
    /**
     * @return array<string, array<int, ValidationRule|Closure|object|string>>
     */
    public function rules(): array
    {
        return [
            'name' => [
                'required',
                'string',
                'max:255',
                'regex:/^[a-z0-9]+(-[a-z0-9]+)*$/',
                Rule::unique(Role::class)->ignore($this->route('role')),
            ],
            'permissions' => ['array'],
            'permissions.*' => ['string', Rule::exists(Permission::class, 'name'), $this->permissionIsGrantable(...)],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.regex' => __('The role name may only contain lowercase letters, numbers, and dashes.'),
        ];
    }

    /**
     * Prevent privilege escalation: nobody can grant a permission they lack.
     */
    private function permissionIsGrantable(string $attribute, mixed $value, Closure $fail): void
    {
        if (is_string($value) && ! $this->user()->can($value)) {
            $fail(__('You are not allowed to grant the :permission permission.', ['permission' => $value]));
        }
    }
}
