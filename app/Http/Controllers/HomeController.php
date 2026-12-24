<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

/**
 * Sends users to the dashboard that matches their permissions. Fortify and the
 * "guest" middleware redirect here after login, registration, and so on.
 */
class HomeController extends Controller
{
    public function __invoke(Request $request): RedirectResponse
    {
        $user = $request->user();

        return match (true) {
            $user->can('dashboard.admin') => redirect()->route('admin.dashboard'),
            $user->can('dashboard.member') => redirect()->route('dashboard'),
            $user->can('profile.view') => redirect()->route('profile.edit'),
            default => redirect()->route('welcome'),
        };
    }
}
