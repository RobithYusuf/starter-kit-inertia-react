<?php

/*
|--------------------------------------------------------------------------
| Roles & Permissions
|--------------------------------------------------------------------------
|
| Single source of truth for the access rules of this application. After
| changing the lists below, run the (idempotent) seeder to apply them:
|
|     php artisan db:seed --class=RolePermissionSeeder
|
*/

return [

    /*
     * This role passes every permission check (see AppServiceProvider) and
     * can only be granted or managed by another user with the same role.
     */
    'super_admin_role' => 'super-admin',

    /*
     * Role given to users who sign up through the registration page.
     */
    'default_role' => 'member',

    /*
     * When enabled, users must verify their email address before they can
     * open any page that requires authentication.
     */
    'require_verified_email' => (bool) env('AUTH_REQUIRE_VERIFIED_EMAIL', false),

    /*
     * Permissions follow the "module.action" format. The module name is used
     * to group permissions in the admin panel.
     */
    'permissions' => [
        // Dashboards
        'dashboard.admin',
        'dashboard.member',

        // User management
        'user.view',
        'user.create',
        'user.edit',
        'user.delete',

        // Role & permission management
        'role.view',
        'role.create',
        'role.edit',
        'role.delete',

        // Own account
        'profile.view',
        'profile.edit',
        'sessions.view',
        'sessions.revoke',
        'settings.view',

        // Component library (developer reference)
        'components.view',
    ],

    /*
     * Default roles and the permissions they receive. These roles cannot be
     * renamed or deleted from the admin panel. The super admin role does not
     * need to be listed because it always has every permission.
     */
    'roles' => [
        'admin' => [
            'dashboard.admin',
            'dashboard.member',
            'user.view',
            'user.create',
            'user.edit',
            'user.delete',
            'profile.view',
            'profile.edit',
            'sessions.view',
            'sessions.revoke',
            'settings.view',
            'components.view',
        ],

        'member' => [
            'dashboard.member',
            'profile.view',
            'profile.edit',
            'sessions.view',
            'sessions.revoke',
            'settings.view',
        ],
    ],

];
