<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(RolePermissionSeeder::class);

        // The demo accounts use a publicly known password. Use the
        // "user:create-super-admin" command on production instead.
        if (! app()->isProduction()) {
            $this->call(UserSeeder::class);
        }
    }
}
