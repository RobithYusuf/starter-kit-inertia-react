<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

/**
 * Creates the roles and permissions from config/access.php. It can be run as
 * often as needed: existing roles only receive permissions that are new, so
 * changes made in the admin panel are never overwritten.
 */
class RolePermissionSeeder extends Seeder
{
    public function run(PermissionRegistrar $registrar): void
    {
        $registrar->forgetCachedPermissions();

        DB::transaction(function (): void {
            $newPermissions = array_filter(
                config('access.permissions'),
                fn (string $name): bool => Permission::findOrCreate($name)->wasRecentlyCreated,
            );

            Role::findOrCreate(config('access.super_admin_role'));

            foreach (config('access.roles') as $name => $permissions) {
                $role = Role::findOrCreate($name);

                $role->givePermissionTo($role->wasRecentlyCreated
                    ? $permissions
                    : array_intersect($permissions, $newPermissions));
            }
        });

        $registrar->forgetCachedPermissions();
    }
}
