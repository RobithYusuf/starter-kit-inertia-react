<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\PermissionController;
use App\Http\Controllers\Admin\RoleController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SessionController;
use App\Models\User;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;
use Spatie\Permission\Models\Role;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Login, registration, password reset, email verification, and two-factor
| routes are registered by Laravel Fortify, see config/fortify.php.
|
*/

Route::inertia('/', 'Welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('welcome');

Route::get('/home', HomeController::class)->middleware('auth')->name('home');

Route::middleware(array_filter([
    'auth',
    config('access.require_verified_email') ? 'verified' : null,
]))->group(function () {
    Route::inertia('/dashboard', 'Dashboard/Member/Index')
        ->middleware('can:dashboard.member')
        ->name('dashboard');

    // Own account
    Route::inertia('/settings', 'Dashboard/Settings')
        ->middleware('can:settings.view')
        ->name('settings');

    Route::controller(ProfileController::class)->prefix('profile')->name('profile.')->group(function () {
        Route::get('/', 'edit')->middleware('can:profile.view')->name('edit');
        Route::put('/', 'update')->middleware('can:profile.edit')->name('update');
        Route::put('/password', 'updatePassword')->middleware(['can:profile.edit', 'throttle:6,1'])->name('password');
    });

    Route::controller(SessionController::class)->prefix('sessions')->name('sessions.')->group(function () {
        Route::get('/', 'index')->middleware('can:sessions.view')->name('index');
        Route::delete('/', 'destroyOthers')->middleware(['can:sessions.revoke', 'throttle:6,1'])->name('destroy-others');
        Route::delete('/{session}', 'destroy')->middleware('can:sessions.revoke')->name('destroy');
    });

    // Admin panel
    Route::middleware('can:dashboard.admin')->prefix('admin')->name('admin.')->group(function () {
        Route::get('/dashboard', DashboardController::class)->name('dashboard');

        Route::inertia('/components', 'Dashboard/Admin/Components/Index')
            ->middleware('can:components.view')
            ->name('components');

        Route::controller(UserController::class)->prefix('users')->name('users.')->group(function () {
            Route::get('/', 'index')->can('viewAny', User::class)->name('index');
            Route::get('/create', 'create')->can('create', User::class)->name('create');
            Route::post('/', 'store')->can('create', User::class)->name('store');
            Route::get('/{user}/edit', 'edit')->can('update', 'user')->name('edit');
            Route::put('/{user}', 'update')->can('update', 'user')->name('update');
            Route::delete('/{user}', 'destroy')->can('delete', 'user')->name('destroy');
        });

        Route::controller(RoleController::class)->prefix('roles')->name('roles.')->group(function () {
            Route::get('/', 'index')->can('viewAny', Role::class)->name('index');
            Route::get('/create', 'create')->can('create', Role::class)->name('create');
            Route::post('/', 'store')->can('create', Role::class)->name('store');
            Route::get('/{role}/edit', 'edit')->can('update', 'role')->name('edit');
            Route::put('/{role}', 'update')->can('update', 'role')->name('update');
            Route::delete('/{role}', 'destroy')->can('delete', 'role')->name('destroy');
        });

        Route::controller(PermissionController::class)->prefix('permissions')->name('permissions.')->group(function () {
            Route::get('/', 'index')->can('viewAny', Role::class)->name('index');
            Route::put('/toggle', 'toggle')->middleware('can:role.edit')->name('toggle');

            // Permissions are part of the code base, so only super admins manage them.
            Route::middleware('role:'.config('access.super_admin_role'))->group(function () {
                Route::get('/create', 'create')->name('create');
                Route::post('/', 'store')->name('store');
                Route::delete('/{permission}', 'destroy')->name('destroy');
            });
        });
    });
});
