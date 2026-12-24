import {
    Cog6ToothIcon,
    ComputerDesktopIcon,
    CubeIcon,
    HomeIcon,
    KeyIcon,
    ShieldCheckIcon,
    UserIcon,
    UsersIcon,
} from '@heroicons/react/24/outline';

/**
 * Items of the sidebar.
 *
 * - route: name of a Laravel route
 * - permission: the item is hidden when the user does not have it
 * - unless: the item is hidden when the user does have this permission
 */
export const navigation = [
    {
        name: 'Main',
        items: [
            { label: 'Dashboard', route: 'admin.dashboard', icon: HomeIcon, permission: 'dashboard.admin' },
            {
                label: 'Dashboard',
                route: 'dashboard',
                icon: HomeIcon,
                permission: 'dashboard.member',
                unless: 'dashboard.admin',
            },
            { label: 'Users', route: 'admin.users.index', icon: UsersIcon, permission: 'user.view' },
            { label: 'Roles', route: 'admin.roles.index', icon: ShieldCheckIcon, permission: 'role.view' },
            { label: 'Permissions', route: 'admin.permissions.index', icon: KeyIcon, permission: 'role.view' },
        ],
    },
    {
        name: 'Account',
        items: [
            { label: 'Profile', route: 'profile.edit', icon: UserIcon, permission: 'profile.view' },
            { label: 'Sessions', route: 'sessions.index', icon: ComputerDesktopIcon, permission: 'sessions.view' },
            { label: 'Settings', route: 'settings', icon: Cog6ToothIcon, permission: 'settings.view' },
        ],
    },
    {
        name: 'Developer',
        items: [{ label: 'Components', route: 'admin.components', icon: CubeIcon, permission: 'components.view' }],
    },
];

/**
 * The groups and items that a user may see.
 *
 * @param {function(string): boolean} can - See usePermission()
 */
export function getVisibleNavigation(can, groups = navigation) {
    return groups
        .map((group) => ({
            ...group,
            items: group.items.filter(
                (item) => (!item.permission || can(item.permission)) && !(item.unless && can(item.unless)),
            ),
        }))
        .filter((group) => group.items.length > 0);
}
