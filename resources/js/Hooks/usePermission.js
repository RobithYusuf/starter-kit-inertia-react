import { usePage } from '@inertiajs/react';

/**
 * Check what the current user is allowed to do. This only controls what is
 * visible: every rule must also be enforced on the server (see routes/web.php).
 */
export function usePermission() {
    const user = usePage().props.auth?.user ?? null;

    const can = (permission) => user?.permissions.includes(permission) ?? false;
    const hasRole = (role) => user?.roles.includes(role) ?? false;

    return {
        user,
        can,
        canAny: (permissions) => permissions.some(can),
        canAll: (permissions) => permissions.every(can),
        hasRole,
        hasAnyRole: (roles) => roles.some(hasRole),
        isAdmin: () => can('dashboard.admin'),
        isSuperAdmin: () => user?.is_super_admin ?? false,
    };
}
