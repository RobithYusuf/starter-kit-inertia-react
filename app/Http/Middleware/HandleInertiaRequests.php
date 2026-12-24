<?php

namespace App\Http\Middleware;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Middleware;
use Spatie\Permission\PermissionRegistrar;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $this->shareFlashMessages($request);

        return [
            ...parent::share($request),
            'app' => [
                'name' => config('app.name'),
            ],
            'auth' => fn (): array => [
                'user' => $this->user($request->user()),
            ],
        ];
    }

    /**
     * Pass messages such as redirect()->with('success', '...') on as Inertia
     * flash data. Unlike props, flash data is not stored in the browser history,
     * so a message does not show up again when the user navigates back.
     */
    private function shareFlashMessages(Request $request): void
    {
        if (! $request->hasSession()) {
            return;
        }

        $messages = array_filter($request->session()->only(['success', 'error', 'warning', 'info']));

        if ($messages !== []) {
            Inertia::flash($messages);
        }
    }

    /**
     * @return array<string, mixed>|null
     */
    private function user(?User $user): ?array
    {
        if (! $user) {
            return null;
        }

        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'avatar' => $user->avatar,
            'is_super_admin' => $user->isSuperAdmin(),
            'roles' => $user->getRoleNames(),
            'permissions' => $user->isSuperAdmin()
                ? $this->allPermissions()
                : $user->getAllPermissions()->pluck('name'),
        ];
    }

    /**
     * Super admins pass every check, even for permissions they were not given.
     *
     * @return array<int, string>
     */
    private function allPermissions(): array
    {
        return app(PermissionRegistrar::class)
            ->getPermissions()
            ->pluck('name')
            ->all();
    }
}
