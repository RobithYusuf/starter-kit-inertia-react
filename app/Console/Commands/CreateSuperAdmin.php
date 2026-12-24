<?php

namespace App\Console\Commands;

use App\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

use function Laravel\Prompts\password;
use function Laravel\Prompts\text;

class CreateSuperAdmin extends Command
{
    /**
     * @var string
     */
    protected $signature = 'user:create-super-admin
        {--name= : The name of the user}
        {--email= : The email address of the user}';

    /**
     * @var string
     */
    protected $description = 'Create a super admin account, for example after the first deployment';

    public function handle(): int
    {
        $validator = Validator::make([
            'name' => $this->option('name') ?? text('Name', required: true),
            'email' => str($this->option('email') ?? text('Email address', required: true))->lower()->toString(),
            // Never accepted as an option because it would end up in the shell history.
            'password' => password('Password', required: true),
        ], [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique(User::class)],
            'password' => ['required', Password::defaults()],
        ]);

        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $error) {
                $this->components->error($error);
            }

            return self::FAILURE;
        }

        $this->callSilently('db:seed', ['--class' => RolePermissionSeeder::class, '--force' => true]);

        $user = DB::transaction(function () use ($validator): User {
            $user = new User($validator->validated());
            $user->email_verified_at = now();
            $user->save();

            return $user->assignRole(config('access.super_admin_role'));
        });

        $this->components->info("Super admin [{$user->email}] created.");

        return self::SUCCESS;
    }
}
