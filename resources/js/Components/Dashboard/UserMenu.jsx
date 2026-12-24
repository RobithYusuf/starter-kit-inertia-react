import {
    ArrowRightStartOnRectangleIcon,
    ChevronDownIcon,
    Cog6ToothIcon,
    MoonIcon,
    SunIcon,
    UserIcon,
} from '@heroicons/react/24/outline';
import Avatar from '@/Components/UI/Avatar';
import Dropdown, { DropdownDivider, DropdownItem, DropdownMenu, DropdownTrigger } from '@/Components/UI/Dropdown';
import { usePermission, useTheme } from '@/Hooks';

export default function UserMenu() {
    const { user, can } = usePermission();
    const { darkMode, toggleDarkMode } = useTheme();
    const AppearanceIcon = darkMode ? SunIcon : MoonIcon;

    // The session can end while the page is still open.
    if (!user) return null;

    return (
        <div className="ml-auto flex items-center gap-1">
            <button
                type="button"
                onClick={toggleDarkMode}
                className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100"
                aria-label={darkMode ? 'Use light mode' : 'Use dark mode'}
            >
                <AppearanceIcon className="size-5" />
            </button>

            <Dropdown>
                <DropdownTrigger>
                    <button
                        type="button"
                        className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-gray-100"
                    >
                        <Avatar src={user.avatar} name={user.name} size="sm" />
                        <span className="hidden max-w-48 truncate text-sm font-medium text-gray-700 sm:block">
                            {user.name}
                        </span>
                        <ChevronDownIcon className="size-4 text-gray-500" />
                        <span className="sr-only">Open user menu</span>
                    </button>
                </DropdownTrigger>

                <DropdownMenu align="right" width="220px">
                    <div className="max-w-64 px-4 py-2">
                        <p className="truncate text-sm font-medium text-gray-900">{user.name}</p>
                        <p className="truncate text-xs text-gray-500">{user.email}</p>
                    </div>
                    <DropdownDivider />
                    {can('profile.view') && (
                        <DropdownItem href={route('profile.edit')} icon={<UserIcon />}>
                            Profile
                        </DropdownItem>
                    )}
                    {can('settings.view') && (
                        <DropdownItem href={route('settings')} icon={<Cog6ToothIcon />}>
                            Settings
                        </DropdownItem>
                    )}
                    <DropdownDivider />
                    <DropdownItem
                        href={route('logout')}
                        method="post"
                        as="button"
                        danger
                        icon={<ArrowRightStartOnRectangleIcon />}
                    >
                        Log out
                    </DropdownItem>
                </DropdownMenu>
            </Dropdown>
        </div>
    );
}
