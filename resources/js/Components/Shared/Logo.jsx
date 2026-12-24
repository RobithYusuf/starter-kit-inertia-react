import { Link, usePage } from '@inertiajs/react';
import { getInitials } from '@/Utils/formatters';

const SIZES = {
    sm: { box: 'size-8 text-sm', text: 'text-base' },
    md: { box: 'size-9 text-sm', text: 'text-base' },
    lg: { box: 'size-10 text-base', text: 'text-xl' },
};

/**
 * Brand of the application. The name comes from APP_NAME in the .env file.
 * Replace the box with the initials to use your own logo everywhere.
 */
export default function Logo({ href = '/', size = 'md', showText = true, subtitle, className = '' }) {
    const name = usePage().props.app?.name ?? '';
    const styles = SIZES[size] ?? SIZES.md;

    return (
        <Link
            href={href}
            className={`inline-flex min-w-0 items-center gap-2 rounded-lg ${className}`}
            aria-label={showText ? undefined : name}
        >
            <span
                className={`flex shrink-0 items-center justify-center rounded-lg bg-primary-600 font-bold text-white ${styles.box}`}
            >
                {getInitials(name)}
            </span>
            {showText && (
                <span className="min-w-0 text-left">
                    <span className={`block truncate font-bold text-gray-900 ${styles.text}`}>{name}</span>
                    {subtitle && <span className="block text-[11px] leading-tight text-gray-500">{subtitle}</span>}
                </span>
            )}
        </Link>
    );
}
