import { Link } from '@inertiajs/react';

const VARIANTS = {
    primary: 'bg-primary-600 text-white shadow-sm hover:bg-primary-700',
    secondary: 'border border-gray-300 bg-surface text-gray-700 hover:bg-gray-50',
    danger: 'bg-red-600 text-white shadow-sm hover:bg-red-700',
    ghost: 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
    link: 'text-primary-600 underline-offset-4 hover:underline dark:text-primary-400',
};

const SIZES = {
    xs: 'h-7 gap-1 px-2.5 text-xs',
    sm: 'h-9 gap-1.5 px-3 text-sm',
    md: 'h-[42px] gap-2 px-4 text-sm',
    lg: 'h-12 gap-2 px-6 text-base',
    xl: 'h-14 gap-2.5 px-8 text-lg',
};

/**
 * Button, or an Inertia link that looks like one when "href" is given.
 *
 * @param {'primary'|'secondary'|'danger'|'ghost'|'link'} variant
 * @param {'xs'|'sm'|'md'|'lg'|'xl'} size
 * @param {boolean} loading - Shows a spinner and prevents clicks
 */
export default function Button({
    href,
    type = 'button',
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    className = '',
    children,
    ...props
}) {
    const classes = `inline-flex shrink-0 items-center justify-center rounded-lg font-semibold whitespace-nowrap transition-colors select-none disabled:opacity-50 ${VARIANTS[variant] ?? VARIANTS.primary} ${SIZES[size] ?? SIZES.md} ${className}`;

    if (href) {
        return (
            <Link href={href} className={classes} {...props}>
                {children}
            </Link>
        );
    }

    return (
        <button
            {...props}
            type={type}
            className={classes}
            disabled={disabled || loading}
            aria-busy={loading || undefined}
        >
            {loading && (
                <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            )}
            {children}
        </button>
    );
}
