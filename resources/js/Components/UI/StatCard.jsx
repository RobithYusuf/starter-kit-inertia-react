import { ArrowTrendingDownIcon, ArrowTrendingUpIcon, ChartBarIcon } from '@heroicons/react/24/outline';
import Skeleton from './Skeleton';

const COLORS = {
    primary: 'bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-400',
    success: 'bg-green-50 text-green-600 dark:bg-green-500/15 dark:text-green-400',
    warning: 'bg-yellow-50 text-yellow-600 dark:bg-yellow-500/15 dark:text-yellow-400',
    danger: 'bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-400',
    info: 'bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
};

const SIZES = {
    sm: { container: 'p-4', iconBox: 'size-10 *:size-5', title: 'text-xs', value: 'text-xl' },
    md: { container: 'p-5', iconBox: 'size-12 *:size-6', title: 'text-sm', value: 'text-2xl' },
    lg: { container: 'p-6', iconBox: 'size-14 *:size-7', title: 'text-base', value: 'text-3xl' },
};

const TRENDS = {
    up: { icon: ArrowTrendingUpIcon, color: 'text-green-600 dark:text-green-400' },
    down: { icon: ArrowTrendingDownIcon, color: 'text-red-600 dark:text-red-400' },
};

/**
 * @param {{value: number, direction: 'up'|'down', label?: string}} trend - Change in percent
 * @param {'primary'|'success'|'warning'|'danger'|'info'} color
 */
export default function StatCard({
    title,
    value,
    icon,
    trend,
    description = trend?.label,
    color = 'primary',
    size = 'md',
    loading = false,
    className = '',
}) {
    const styles = SIZES[size] ?? SIZES.md;
    const { icon: TrendIcon, color: trendColor } = TRENDS[trend?.direction] ?? TRENDS.up;

    return (
        <div
            className={`flex items-start gap-4 rounded-xl border border-gray-200 bg-surface shadow-sm ${styles.container} ${className}`}
        >
            <div
                className={`flex shrink-0 items-center justify-center rounded-xl ${styles.iconBox} ${COLORS[color] ?? COLORS.primary}`}
            >
                {icon ?? <ChartBarIcon />}
            </div>

            <div className="min-w-0 flex-1">
                <p className={`font-medium text-gray-500 ${styles.title}`}>{title}</p>
                {loading ? (
                    <Skeleton width="75%" height="24px" className="mt-2" />
                ) : (
                    <>
                        <div className="mt-1 flex items-baseline gap-2">
                            <span className={`truncate font-bold text-gray-900 ${styles.value}`}>{value}</span>
                            {trend && (
                                <span className={`inline-flex items-center gap-0.5 text-sm font-medium ${trendColor}`}>
                                    <TrendIcon className="size-4" />
                                    {trend.value}%
                                </span>
                            )}
                        </div>
                        {description && <p className="mt-1 text-xs text-gray-500">{description}</p>}
                    </>
                )}
            </div>
        </div>
    );
}

const COLUMNS = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

export function StatCardGroup({ children, columns = 4, className = '' }) {
    return <div className={`grid gap-4 ${COLUMNS[columns] ?? COLUMNS[4]} ${className}`}>{children}</div>;
}
