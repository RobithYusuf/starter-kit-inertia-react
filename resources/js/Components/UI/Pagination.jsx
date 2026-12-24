import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid';
import { Link } from '@inertiajs/react';
import { formatNumber } from '@/Utils/formatters';

const ITEM = 'inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2 text-sm font-medium';

/**
 * Navigation for a Laravel paginator. Pass the paginator with the spread
 * operator: <Pagination {...users} />
 */
export default function Pagination({ links = [], from, to, total = 0, className = '' }) {
    if (!total) return null;

    return (
        <div
            className={`flex flex-col items-center justify-between gap-4 border-t border-gray-200 px-4 py-3 sm:flex-row sm:px-6 ${className}`}
        >
            <p className="text-sm text-gray-600">
                Showing <span className="font-semibold text-gray-900">{formatNumber(from ?? 0)}</span> to{' '}
                <span className="font-semibold text-gray-900">{formatNumber(to ?? 0)}</span> of{' '}
                <span className="font-semibold text-gray-900">{formatNumber(total)}</span> results
            </p>

            {/* The first and last links are "Previous" and "Next". */}
            {links.length > 3 && (
                <nav className="flex flex-wrap justify-center gap-1" aria-label="Pagination">
                    {links.map((link, index) => (
                        <PageLink
                            key={index}
                            link={link}
                            isPrevious={index === 0}
                            isNext={index === links.length - 1}
                        />
                    ))}
                </nav>
            )}
        </div>
    );
}

function PageLink({ link, isPrevious, isNext }) {
    let content = link.label;
    let ariaLabel = `Page ${link.label}`;

    if (isPrevious) {
        content = <ChevronLeftIcon className="size-5" />;
        ariaLabel = 'Previous page';
    } else if (isNext) {
        content = <ChevronRightIcon className="size-5" />;
        ariaLabel = 'Next page';
    }

    if (link.active) {
        return (
            <span aria-current="page" className={`${ITEM} border-primary-600 bg-primary-600 text-white`}>
                {content}
            </span>
        );
    }

    if (!link.url) {
        return <span className={`${ITEM} border-gray-200 text-gray-400`}>{content}</span>;
    }

    return (
        <Link
            href={link.url}
            aria-label={ariaLabel}
            className={`${ITEM} border-gray-200 bg-surface text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50`}
        >
            {content}
        </Link>
    );
}
