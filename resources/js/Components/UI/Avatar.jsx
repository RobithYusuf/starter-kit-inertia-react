import { UserIcon } from '@heroicons/react/24/solid';
import { useState } from 'react';
import { getInitials } from '@/Utils/formatters';

const SIZES = {
    xs: { box: 'size-6 text-[10px]', dot: 'size-1.5 border', overlap: '-ml-2' },
    sm: { box: 'size-8 text-xs', dot: 'size-2 border', overlap: '-ml-2.5' },
    md: { box: 'size-10 text-sm', dot: 'size-2.5 border-2', overlap: '-ml-3' },
    lg: { box: 'size-12 text-base', dot: 'size-3 border-2', overlap: '-ml-4' },
    xl: { box: 'size-16 text-xl', dot: 'size-4 border-2', overlap: '-ml-5' },
    '2xl': { box: 'size-24 text-3xl', dot: 'size-5 border-2', overlap: '-ml-6' },
};

const SHAPES = {
    circle: 'rounded-full',
    square: 'rounded-none',
    rounded: 'rounded-lg',
};

const STATUS_COLORS = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500',
};

/**
 * User avatar. Falls back to the initials when there is no (working) image.
 */
export default function Avatar({ src, alt, name, size = 'md', shape = 'circle', status, className = '', onClick }) {
    const [failedSrc, setFailedSrc] = useState(null);
    const { box, dot } = SIZES[size] ?? SIZES.md;
    const shapeClass = SHAPES[shape] ?? SHAPES.circle;
    const Component = onClick ? 'button' : 'span';

    return (
        <Component
            type={onClick ? 'button' : undefined}
            onClick={onClick}
            className={`relative inline-flex shrink-0 ${box} ${shapeClass} ${onClick ? 'transition-opacity hover:opacity-80' : ''} ${className}`}
        >
            {src && src !== failedSrc ? (
                <img
                    src={src}
                    alt={alt ?? name ?? 'Avatar'}
                    onError={() => setFailedSrc(src)}
                    className={`size-full object-cover ${shapeClass}`}
                />
            ) : (
                <span
                    className={`flex size-full items-center justify-center bg-primary-100 font-semibold text-primary-700 dark:bg-primary-500/20 dark:text-primary-300 ${shapeClass}`}
                >
                    {name ? getInitials(name) : <UserIcon className="size-1/2" />}
                </span>
            )}

            {status && (
                <span
                    title={status}
                    className={`absolute right-0 bottom-0 rounded-full border-surface ${dot} ${STATUS_COLORS[status] ?? STATUS_COLORS.offline}`}
                />
            )}
        </Component>
    );
}

export function AvatarGroup({ avatars = [], max = 4, size = 'md', className = '' }) {
    const { box, overlap } = SIZES[size] ?? SIZES.md;
    const remaining = avatars.length - max;

    return (
        <div className={`flex items-center ${className}`}>
            {avatars.slice(0, max).map((avatar, index) => (
                <Avatar
                    key={avatar.id ?? index}
                    {...avatar}
                    size={size}
                    className={`bg-surface ring-2 ring-surface ${index > 0 ? overlap : ''}`}
                />
            ))}
            {remaining > 0 && (
                <span
                    className={`relative inline-flex items-center justify-center rounded-full bg-gray-200 font-medium text-gray-600 ring-2 ring-surface ${box} ${overlap}`}
                >
                    +{remaining}
                </span>
            )}
        </div>
    );
}
