import { XMarkIcon } from '@heroicons/react/24/outline';

const SIZES = {
    xs: 'text-xs px-1.5 py-0.5',
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-0.5',
    lg: 'text-sm px-3 py-1',
};

const VARIANTS = {
    default: { badge: 'border-gray-200 bg-gray-100 text-gray-700', dot: 'bg-gray-400' },
    primary: {
        badge: 'border-primary-200 bg-primary-100 text-primary-700 dark:border-primary-500/30 dark:bg-primary-500/15 dark:text-primary-300',
        dot: 'bg-primary-500',
    },
    success: {
        badge: 'border-green-200 bg-green-100 text-green-700 dark:border-green-500/30 dark:bg-green-500/15 dark:text-green-300',
        dot: 'bg-green-500',
    },
    warning: {
        badge: 'border-yellow-200 bg-yellow-100 text-yellow-700 dark:border-yellow-500/30 dark:bg-yellow-500/15 dark:text-yellow-300',
        dot: 'bg-yellow-500',
    },
    danger: {
        badge: 'border-red-200 bg-red-100 text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300',
        dot: 'bg-red-500',
    },
    info: {
        badge: 'border-blue-200 bg-blue-100 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/15 dark:text-blue-300',
        dot: 'bg-blue-500',
    },
    purple: {
        badge: 'border-purple-200 bg-purple-100 text-purple-700 dark:border-purple-500/30 dark:bg-purple-500/15 dark:text-purple-300',
        dot: 'bg-purple-500',
    },
};

/**
 * Small label.
 *
 * @param {'default'|'primary'|'success'|'warning'|'danger'|'info'|'purple'} variant
 */
export default function Badge({
    children,
    variant = 'default',
    size = 'md',
    rounded = false,
    dot = false,
    removable = false,
    onRemove,
    className = '',
}) {
    const styles = VARIANTS[variant] ?? VARIANTS.default;

    return (
        <span
            className={`inline-flex items-center gap-1.5 border font-medium ${SIZES[size] ?? SIZES.md} ${styles.badge} ${rounded ? 'rounded-full' : 'rounded-md'} ${className}`}
        >
            {dot && <span className={`size-1.5 rounded-full ${styles.dot}`} />}
            {children}
            {removable && (
                <button
                    type="button"
                    onClick={onRemove}
                    className="-mr-1 rounded-full p-0.5 transition-colors hover:bg-black/10 dark:hover:bg-white/10"
                    aria-label="Remove"
                >
                    <XMarkIcon className="size-3" />
                </button>
            )}
        </span>
    );
}

export function BadgeGroup({ children, className = '' }) {
    return <div className={`flex flex-wrap gap-2 ${className}`}>{children}</div>;
}
