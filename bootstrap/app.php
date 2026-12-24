<?php

use App\Http\Middleware\AddSecurityHeaders;
use App\Http\Middleware\EnsureUserIsActive;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Inertia\ExceptionResponse;
use Inertia\Inertia;
use Spatie\Permission\Middleware\PermissionMiddleware;
use Spatie\Permission\Middleware\RoleMiddleware;
use Spatie\Permission\Middleware\RoleOrPermissionMiddleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->append(AddSecurityHeaders::class);

        // Logs out other devices as soon as a password changes.
        $middleware->authenticateSessions();

        $middleware->redirectUsersTo(fn (): string => route('home'));

        $middleware->web(append: [
            EnsureUserIsActive::class,
            HandleInertiaRequests::class,
        ]);

        // Multiple values are separated by a pipe, e.g. "role:admin|editor".
        $middleware->alias([
            'role' => RoleMiddleware::class,
            'permission' => PermissionMiddleware::class,
            'role_or_permission' => RoleOrPermissionMiddleware::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        Inertia::handleExceptionsUsing(function (ExceptionResponse $response) {
            // The CSRF token expired, let the user retry with a fresh one.
            if ($response->statusCode() === 419) {
                return back()->with('error', __('The page expired, please try again.'));
            }

            // Keep the detailed error page during development.
            if (config('app.debug') && $response->statusCode() >= 500) {
                return null;
            }

            if (in_array($response->statusCode(), [403, 404, 429, 500, 503], true)) {
                return $response
                    ->render('Error', ['status' => $response->statusCode()])
                    ->withSharedData();
            }

            return null;
        });
    })->create();
