const SIZES = {
    xs: 'size-3 border',
    sm: 'size-4 border-2',
    md: 'size-6 border-2',
    lg: 'size-8 border-2',
    xl: 'size-12 border-3',
};

const COLORS = {
    primary: 'border-primary-600',
    white: 'border-white',
    gray: 'border-gray-600',
    current: 'border-current',
};

export default function Spinner({
    size = 'md',
    color = 'primary',
    className = '',
    label = 'Loading...',
    showLabel = false,
}) {
    return (
        <span className={`inline-flex items-center gap-2 ${className}`} role="status">
            <span
                className={`animate-spin rounded-full ${SIZES[size] ?? SIZES.md} ${COLORS[color] ?? COLORS.primary} border-t-transparent`}
            />
            <span className={showLabel ? 'text-sm text-gray-600' : 'sr-only'}>{label}</span>
        </span>
    );
}
