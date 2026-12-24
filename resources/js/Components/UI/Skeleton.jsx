const ANIMATIONS = {
    pulse: 'animate-pulse bg-gray-200',
    wave: 'animate-shimmer bg-linear-to-r from-gray-200 via-gray-100 to-gray-200 bg-size-[200%_100%]',
    none: 'bg-gray-200',
};

const VARIANTS = {
    text: { className: 'rounded', width: '100%', height: '16px' },
    circular: { className: 'rounded-full', width: '40px', height: '40px' },
    rectangular: { className: '', width: '100%', height: '100px' },
    rounded: { className: 'rounded-lg', width: '100%', height: '100px' },
};

/**
 * Placeholder while content is loading.
 *
 * @param {'text'|'circular'|'rectangular'|'rounded'} variant
 * @param {'pulse'|'wave'|'none'} animation
 * @param {number} lines - Number of lines for the text variant
 */
export default function Skeleton({ variant = 'text', width, height, className = '', animation = 'pulse', lines = 1 }) {
    const styles = VARIANTS[variant] ?? VARIANTS.text;
    const classes = `${ANIMATIONS[animation] ?? ANIMATIONS.pulse} ${styles.className}`;
    const dimensions = { width: width ?? styles.width, height: height ?? styles.height };

    if (variant === 'text' && lines > 1) {
        return (
            <div className={`space-y-2 ${className}`} aria-hidden="true">
                {Array.from({ length: lines }, (_, index) => (
                    <div
                        key={index}
                        className={classes}
                        style={index === lines - 1 ? { ...dimensions, width: '75%' } : dimensions}
                    />
                ))}
            </div>
        );
    }

    return <div className={`${classes} ${className}`} style={dimensions} aria-hidden="true" />;
}

export function SkeletonCard({ className = '' }) {
    return (
        <div className={`rounded-lg bg-surface p-4 shadow-sm ${className}`}>
            <div className="mb-4 flex items-center gap-4">
                <Skeleton variant="circular" width="48px" height="48px" className="shrink-0" />
                <div className="flex-1 space-y-2">
                    <Skeleton width="60%" />
                    <Skeleton width="40%" height="12px" />
                </div>
            </div>
            <Skeleton lines={3} />
        </div>
    );
}

export function SkeletonTable({ rows = 5, columns = 4, className = '' }) {
    return (
        <div className={`divide-y divide-gray-200 overflow-hidden rounded-lg bg-surface ${className}`}>
            <div className="flex gap-4 bg-gray-50 p-4">
                {Array.from({ length: columns }, (_, column) => (
                    <Skeleton key={column} height="20px" />
                ))}
            </div>
            {Array.from({ length: rows }, (_, row) => (
                <div key={row} className="flex gap-4 p-4">
                    {Array.from({ length: columns }, (_, column) => (
                        <Skeleton key={column} />
                    ))}
                </div>
            ))}
        </div>
    );
}

export function SkeletonList({ items = 5, className = '' }) {
    return (
        <div className={`space-y-4 ${className}`}>
            {Array.from({ length: items }, (_, index) => (
                <div key={index} className="flex items-center gap-4">
                    <Skeleton variant="circular" className="shrink-0" />
                    <div className="flex-1 space-y-2">
                        <Skeleton width="70%" />
                        <Skeleton width="50%" height="12px" />
                    </div>
                </div>
            ))}
        </div>
    );
}
