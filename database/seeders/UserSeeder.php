<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

/**
 * Demo accounts for local development. All passwords are "password".
 */
class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Never add accounts with a known password next to real ones.
        if (User::exists()) {
            return;
        }

        $accounts = [
            'superadmin@example.com' => ['Super Admin', config('access.super_admin_role')],
            'admin@example.com' => ['Admin User', 'admin'],
            'member@example.com' => ['Member User', 'member'],
        ];

        foreach ($accounts as $email => [$name, $role]) {
            User::factory()->withRole($role)->create(['name' => $name, 'email' => $email]);
        }

        User::factory(50)->withRole('member')->create();
    }
}
