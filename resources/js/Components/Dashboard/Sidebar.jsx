import { ArrowRightStartOnRectangleIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { Link, usePage } from '@inertiajs/react';
import { useRef } from 'react';
import Logo from '@/Components/Shared/Logo';
import { getVisibleNavigation } from '@/config/navigation';
import { useDismiss, usePermission } from '@/Hooks';

export default function Sidebar({ isOpen, isMobile, isCollapsed, onClose }) {
    const sidebarRef = useRef(null);
    const { can, isAdmin } = usePermission();
    const isHidden = isMobile && !isOpen;

    useDismiss(isMobile && isOpen, [sidebarRef], onClose);

    return (
        <>
            {isMobile && isOpen && <div className="fixed inset-0 z-30 animate-fade-in bg-black/50" />}

            <aside
                ref={sidebarRef}
                inert={isHidden}
                className={`fixed inset-y-0 left-0 z-40 flex shrink-0 flex-col border-r border-gray-200 bg-surface transition-[width,transform] duration-300 md:static md:translate-x-0 ${isCollapsed ? 'w-16' : 'w-64'} ${isHidden ? '-translate-x-full' : 'translate-x-0'}`}
            >
                <div
                    className={`flex h-16 shrink-0 items-center border-b border-gray-200 ${isCollapsed ? 'justify-center' : 'justify-between px-4'}`}
                >
                    <Logo
                        href={route('home')}
                        showText={!isCollapsed}
                        subtitle={isAdmin() ? 'Admin Panel' : 'Member Area'}
                    />
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 md:hidden"
                        aria-label="Close menu"
                    >
                        <XMarkIcon className="size-5" />
                    </button>
                </div>

                <nav
                    className={`flex-1 space-y-4 overflow-y-auto py-4 ${isCollapsed ? 'px-2' : 'px-3'}`}
                    aria-label="Main"
                >
                    {getVisibleNavigation(can).map((group, index) => (
                        <div key={group.name}>
                            {isCollapsed ? (
                                index > 0 && <hr className="mb-4 border-gray-200" />
                            ) : (
                                <h2 className="mb-2 px-3 text-xs font-semibold tracking-wider text-gray-400 uppercase">
                                    {group.name}
                                </h2>
                            )}
                            <ul className="space-y-1">
                                {group.items.map((item) => (
                                    <li key={item.route}>
                                        <SidebarLink item={item} isCollapsed={isCollapsed} onClick={onClose} />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>

                <div className={`border-t border-gray-200 py-3 ${isCollapsed ? 'px-2' : 'px-3'}`}>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        title={isCollapsed ? 'Log out' : undefined}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400 ${isCollapsed ? 'justify-center' : ''}`}
                    >
                        <ArrowRightStartOnRectangleIcon className="size-5 shrink-0" />
                        <span className={isCollapsed ? 'sr-only' : ''}>Log out</span>
                    </Link>
                </div>
            </aside>
        </>
    );
}

function SidebarLink({ item, isCollapsed, onClick }) {
    const currentPath = usePage().url.split('?')[0];
    const path = route(item.route, {}, false);
    const isActive = currentPath === path || currentPath.startsWith(`${path}/`);
    const color = isActive
        ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300'
        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900';

    return (
        <Link
            href={route(item.route)}
            onClick={onClick}
            title={isCollapsed ? item.label : undefined}
            aria-current={isActive ? 'page' : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isCollapsed ? 'justify-center' : ''} ${color}`}
        >
            <item.icon className={`size-5 shrink-0 ${isActive ? '' : 'text-gray-400'}`} />
            <span className={isCollapsed ? 'sr-only' : ''}>{item.label}</span>
        </Link>
    );
}
