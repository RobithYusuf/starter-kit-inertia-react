<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Support\UserAgent;
use Illuminate\Database\Query\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class SessionController extends Controller
{
    /**
     * List the browser sessions of the current user.
     */
    public function index(Request $request): Response
    {
        return Inertia::render('Dashboard/Sessions', [
            'sessions' => $this->sessions($request),
            'supported' => $this->usesDatabaseSessions(),
        ]);
    }

    /**
     * Log out a single session of the current user.
     */
    public function destroy(Request $request, string $session): RedirectResponse
    {
        $sessionId = $this->usesDatabaseSessions()
            ? $this->query($request->user())->pluck('id')->first(
                fn (string $id): bool => hash_equals($this->publicId($id), $session)
            )
            : null;

        if ($sessionId === null) {
            return back()->with('error', __('Session not found.'));
        }

        if ($sessionId === $request->session()->getId()) {
            return back()->with('error', __('Use the logout button to end your current session.'));
        }

        $this->query($request->user())->where('id', $sessionId)->delete();
        $this->revokeRememberCookies($request);

        return back()->with('success', __('Session has been logged out.'));
    }

    /**
     * Log out every session of the current user except this one.
     */
    public function destroyOthers(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'password' => ['required', 'string', 'current_password:web'],
        ]);

        // Rehashes the password, which invalidates the sessions and "remember
        // me" cookies on all other devices (see AuthenticateSession).
        Auth::guard('web')->logoutOtherDevices($validated['password']);

        if ($this->usesDatabaseSessions()) {
            $this->query($request->user())->where('id', '!=', $request->session()->getId())->delete();
        }

        return back()->with('success', __('All other sessions have been logged out.'));
    }

    /**
     * @return Collection<int, array{id: string, ip_address: mixed, is_current_device: bool, last_active: string, browser: string, platform: string, device_type: string}>
     */
    private function sessions(Request $request): Collection
    {
        if (! $this->usesDatabaseSessions()) {
            return new Collection;
        }

        return $this->query($request->user())
            ->orderByDesc('last_activity')
            ->get(['id', 'ip_address', 'user_agent', 'last_activity'])
            ->map(function (object $session) use ($request): array {
                $userAgent = new UserAgent((string) $session->user_agent);

                return [
                    'id' => $this->publicId($session->id),
                    'ip_address' => $session->ip_address,
                    'is_current_device' => $session->id === $request->session()->getId(),
                    'last_active' => Carbon::createFromTimestamp($session->last_activity)->toIso8601String(),
                    'browser' => $userAgent->browser(),
                    'platform' => $userAgent->platform(),
                    'device_type' => $userAgent->deviceType(),
                ];
            });
    }

    /**
     * A session ID is a credential, so only a hash of it is sent to the browser.
     */
    private function publicId(string $sessionId): string
    {
        return hash('sha256', $sessionId);
    }

    /**
     * Without this, a revoked device that used "remember me" would simply be
     * logged in again on its next request.
     */
    private function revokeRememberCookies(Request $request): void
    {
        $guard = Auth::guard('web');
        $user = $request->user();

        $user->setRememberToken(Str::random(60));
        $user->save();

        if ($request->hasCookie($guard->getRecallerName())) {
            $guard->login($user, remember: true);
        }
    }

    private function usesDatabaseSessions(): bool
    {
        return config('session.driver') === 'database';
    }

    private function query(User $user): Builder
    {
        return DB::connection(config('session.connection'))
            ->table(config('session.table', 'sessions'))
            ->where('user_id', $user->getKey());
    }
}
