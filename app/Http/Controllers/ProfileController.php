<?php

namespace App\Http\Controllers;

use App\Actions\Fortify\UpdateUserPassword;
use App\Actions\Fortify\UpdateUserProfileInformation;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Laravel\Fortify\Features;

class ProfileController extends Controller
{
    /**
     * Show the profile page.
     */
    public function edit(Request $request): Response
    {
        $user = $request->user();

        return Inertia::render('Dashboard/Profile/Edit', [
            'profile' => [
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->getRoleNames()->first(),
                'email_verified' => $user->hasVerifiedEmail(),
                'member_since' => $user->created_at?->toIso8601String(),
            ],
            'twoFactor' => Features::canManageTwoFactorAuthentication() ? [
                'enabled' => $user->hasEnabledTwoFactorAuthentication(),
                'pending' => $user->two_factor_secret !== null && $user->two_factor_confirmed_at === null,
            ] : null,
        ]);
    }

    /**
     * Update the profile information.
     */
    public function update(Request $request, UpdateUserProfileInformation $updater): RedirectResponse
    {
        $updater->update($request->user(), $request->all());

        return back()->with('success', __('Profile updated successfully.'));
    }

    /**
     * Update the password. Sessions on other devices are signed out by the
     * AuthenticateSession middleware because the password hash changes.
     */
    public function updatePassword(Request $request, UpdateUserPassword $updater): RedirectResponse
    {
        $updater->update($request->user(), $request->all());

        return back()->with('success', __('Password updated successfully.'));
    }
}
