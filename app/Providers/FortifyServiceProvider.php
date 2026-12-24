<?php

namespace App\Providers;

use App\Actions\Fortify\CreateNewUser;
use App\Actions\Fortify\ResetUserPassword;
use App\Actions\Fortify\UpdateUserPassword;
use App\Actions\Fortify\UpdateUserProfileInformation;
use App\Http\Responses\PasswordResetLinkResponse;
use App\Models\User;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Timebox;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Laravel\Fortify\Contracts\FailedPasswordResetLinkRequestResponse;
use Laravel\Fortify\Features;
use Laravel\Fortify\Fortify;
use Laravel\Fortify\LoginRateLimiter;

class FortifyServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(FailedPasswordResetLinkRequestResponse::class, PasswordResetLinkResponse::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Fortify::createUsersUsing(CreateNewUser::class);
        Fortify::updateUserProfileInformationUsing(UpdateUserProfileInformation::class);
        Fortify::updateUserPasswordsUsing(UpdateUserPassword::class);
        Fortify::resetUserPasswordsUsing(ResetUserPassword::class);

        $this->configureAuthentication();
        $this->configureRateLimiting();
        $this->configureViews();
    }

    private function configureAuthentication(): void
    {
        // The timebox gives every failed attempt the same duration. Otherwise it
        // would show which emails exist, as only those have a password to check.
        Fortify::authenticateUsing(fn (Request $request): ?User => app(Timebox::class)->call(
            function (Timebox $timebox) use ($request): ?User {
                $user = $this->findByCredentials($request);

                if ($user) {
                    $timebox->returnEarly();
                }

                return $user;
            },
            (int) config('auth.timebox_duration', 200_000),
        ));
    }

    private function findByCredentials(Request $request): ?User
    {
        $user = User::firstWhere('email', $request->string('email')->toString());

        // Unknown emails and wrong passwords must be indistinguishable.
        if (! $user || ! Hash::check($request->string('password')->toString(), $user->password)) {
            return null;
        }

        if (! $user->is_active) {
            throw ValidationException::withMessages([
                'email' => __('Your account has been deactivated.'),
            ]);
        }

        return $user;
    }

    private function configureRateLimiting(): void
    {
        RateLimiter::for('login', fn (Request $request): Limit => Limit::perMinute(5)
            ->by(app(LoginRateLimiter::class)->throttleKeyFor($request))
            ->response(fn (Request $request, array $headers) => throw ValidationException::withMessages([
                'email' => __('auth.throttle', ['seconds' => $headers['Retry-After'] ?? 60]),
            ])));

        RateLimiter::for('two-factor', fn (Request $request): Limit => Limit::perMinute(5)
            ->by($request->session()->get('login.id')));

        // Applied to every Fortify route, but only limits the public forms
        // that have no throttling of their own.
        RateLimiter::for('auth-forms', fn (Request $request): Limit => $request->isMethod('POST')
            && $request->is('register', 'forgot-password', 'reset-password')
                ? Limit::perMinute(10)->by($request->ip())
                : Limit::none());
    }

    private function configureViews(): void
    {
        Fortify::loginView(fn () => Inertia::render('Auth/Login', [
            'status' => session('status'),
            'canRegister' => Features::enabled(Features::registration()),
            'canResetPassword' => Features::enabled(Features::resetPasswords()),
        ]));

        Fortify::registerView(fn () => Inertia::render('Auth/Register'));

        Fortify::requestPasswordResetLinkView(fn () => Inertia::render('Auth/ForgotPassword', [
            'status' => session('status'),
        ]));

        Fortify::resetPasswordView(fn (Request $request) => Inertia::render('Auth/ResetPassword', [
            'token' => $request->route('token'),
            'email' => $request->string('email')->toString(),
        ]));

        Fortify::verifyEmailView(fn () => Inertia::render('Auth/VerifyEmail', [
            'status' => session('status'),
        ]));

        Fortify::confirmPasswordView(fn () => Inertia::render('Auth/ConfirmPassword'));

        Fortify::twoFactorChallengeView(fn () => Inertia::render('Auth/TwoFactorChallenge'));
    }
}
