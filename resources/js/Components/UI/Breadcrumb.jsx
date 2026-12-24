import { ChevronRightIcon } from '@heroicons/react/20/solid';
import { Link } from '@inertiajs/react';

/**
 * @param {{label: string, href?: string, icon?: React.ReactNode}[]} items
 * @param {React.ReactNode} separator - Shown between items, a chevron by default
 */
export default function Breadcrumb({ items = [], separator, className = '' }) {
    return (
        <nav className={className} aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm font-medium">
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;

                    return (
                        <li key={item.href ?? item.label} className="flex items-center gap-2">
                            {index > 0 && (
                                <span className="text-gray-400" aria-hidden="true">
                                    {separator ?? <ChevronRightIcon className="size-5" />}
                                </span>
                            )}
                            {item.href && !isLast ? (
                                <Link
                                    href={item.href}
                                    className="flex items-center gap-2 text-gray-700 transition-colors hover:text-primary-600 dark:hover:text-primary-400"
                                >
                                    {item.icon}
                                    {item.label}
                                </Link>
                            ) : (
                                <span
                                    className="flex items-center gap-2 text-gray-500"
                                    aria-current={isLast ? 'page' : undefined}
                                >
                                    {item.icon}
                                    {item.label}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
