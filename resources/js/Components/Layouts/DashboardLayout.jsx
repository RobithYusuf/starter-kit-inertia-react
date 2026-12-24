import { Bars3BottomLeftIcon, Bars3Icon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import Sidebar from '@/Components/Dashboard/Sidebar';
import UserMenu from '@/Components/Dashboard/UserMenu';
import { useIsMobile, useLocalStorage, useMediaQuery } from '@/Hooks';

const TOGGLE_BUTTON = 'rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100';

export default function DashboardLayout({ children }) {
    const isMobile = useIsMobile();
    const isDesktop = useMediaQuery('(min-width: 1024px)');
    const [isOpen, setIsOpen] = useState(false);
    const [collapsedPreference, setCollapsedPreference] = useLocalStorage('sidebarCollapsed', null);

    // Tablets start with a collapsed sidebar until the user chooses otherwise.
    const isCollapsed = !isMobile && (collapsedPreference ?? !isDesktop);

    return (
        <div className="flex h-dvh overflow-hidden">
            <a
                href="#content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
            >
                Skip to content
            </a>

            <Sidebar isOpen={isOpen} isMobile={isMobile} isCollapsed={isCollapsed} onClose={() => setIsOpen(false)} />

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-surface px-3 shadow-sm sm:px-4 lg:px-6">
                    <button
                        type="button"
                        onClick={() => setIsOpen(true)}
                        className={`md:hidden ${TOGGLE_BUTTON}`}
                        aria-label="Open menu"
                    >
                        <Bars3Icon className="size-6" />
                    </button>
                    <button
                        type="button"
                        onClick={() => setCollapsedPreference(!isCollapsed)}
                        className={`hidden md:block ${TOGGLE_BUTTON}`}
                        aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    >
                        <Bars3BottomLeftIcon className="size-6" />
                    </button>

                    <UserMenu />
                </header>

                {/* scroll-region lets Inertia manage the scroll position of this element. */}
                <main id="content" scroll-region="" tabIndex={-1} className="flex-1 overflow-y-auto focus:outline-none">
                    <div className="p-3 sm:p-4 lg:p-6">{children}</div>
                </main>
            </div>
        </div>
    );
}
