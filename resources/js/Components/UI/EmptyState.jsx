import { ExclamationTriangleIcon, InboxIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import Button from './Button';

const SIZES = {
    sm: { container: 'py-8', icon: 'size-12', title: 'text-base', description: 'text-sm' },
    md: { container: 'py-12', icon: 'size-16', title: 'text-lg', description: 'text-sm' },
    lg: { container: 'py-16', icon: 'size-20', title: 'text-xl', description: 'text-base' },
};

/**
 * Placeholder for lists without items.
 *
 * @param {React.ReactNode} action - Custom action, or use "actionLabel" with "onAction"
 */
export default function EmptyState({
    icon,
    title = 'No data found',
    description,
    action,
    actionLabel,
    onAction,
    size = 'md',
    className = '',
}) {
    const styles = SIZES[size] ?? SIZES.md;

    return (
        <div className={`flex flex-col items-center px-6 text-center ${styles.container} ${className}`}>
            <div className={`mb-4 text-gray-300 *:size-full ${styles.icon}`}>
                {icon ?? <InboxIcon strokeWidth={1} />}
            </div>
            <h3 className={`font-semibold text-gray-900 ${styles.title}`}>{title}</h3>
            {description && <p className={`mt-2 max-w-sm text-gray-500 ${styles.description}`}>{description}</p>}
            {(action || (actionLabel && onAction)) && (
                <div className="mt-6">{action ?? <Button onClick={onAction}>{actionLabel}</Button>}</div>
            )}
        </div>
    );
}

export function EmptySearch({ query = '', onClear, className = '' }) {
    return (
        <EmptyState
            icon={<MagnifyingGlassIcon strokeWidth={1} />}
            title="No results found"
            description={
                query
                    ? `Nothing matches "${query}". Try a different search term.`
                    : 'Try to adjust your search or filters.'
            }
            action={
                onClear && (
                    <Button variant="secondary" size="sm" onClick={onClear}>
                        Clear filters
                    </Button>
                )
            }
            className={className}
        />
    );
}

export function EmptyError({ message = 'Something went wrong.', onRetry, className = '' }) {
    return (
        <EmptyState
            icon={<ExclamationTriangleIcon strokeWidth={1} className="text-red-400" />}
            title="Error"
            description={message}
            actionLabel={onRetry ? 'Try again' : undefined}
            onAction={onRetry}
            className={className}
        />
    );
}
