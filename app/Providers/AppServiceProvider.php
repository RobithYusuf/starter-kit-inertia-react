<?php

namespace App\Providers;

use App\Models\User;
use App\Policies\RolePolicy;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;
use Spatie\Permission\Models\Role;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $isProduction = $this->app->isProduction();

        // Surface N+1 queries, typos and ignored attributes during development.
        Model::shouldBeStrict(! $isProduction);

        // Block "migrate:fresh", "db:wipe" and friends on production.
        DB::prohibitDestructiveCommands($isProduction);

        Password::defaults(fn (): Password => $isProduction
            ? Password::min(8)->letters()->mixedCase()->numbers()->uncompromised()
            : Password::min(8));

        Gate::before(fn (User $user): ?bool => $user->isSuperAdmin() ? true : null);
        Gate::policy(Role::class, RolePolicy::class);
    }
}
