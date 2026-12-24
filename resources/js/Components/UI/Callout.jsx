import {
    CheckCircleIcon,
    ExclamationTriangleIcon,
    InformationCircleIcon,
    XCircleIcon,
} from '@heroicons/react/24/outline';

const VARIANTS = {
    info: {
        icon: InformationCircleIcon,
        box: 'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-200',
    },
    success: {
        icon: CheckCircleIcon,
        box: 'border-green-200 bg-green-50 text-green-800 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-200',
    },
    warning: {
        icon: ExclamationTriangleIcon,
        box: 'border-yellow-200 bg-yellow-50 text-yellow-800 dark:border-yellow-500/30 dark:bg-yellow-500/10 dark:text-yellow-200',
    },
    danger: {
        icon: XCircleIcon,
        box: 'border-red-200 bg-red-50 text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200',
    },
};

/**
 * Message that is part of the page. Use the AlertContext for notifications.
 *
 * @param {'info'|'success'|'warning'|'danger'} variant
 */
export default function Callout({ variant = 'info', title, children, className = '' }) {
    const { icon: Icon, box } = VARIANTS[variant] ?? VARIANTS.info;

    return (
        <div className={`flex gap-3 rounded-lg border p-4 text-sm ${box} ${className}`}>
            <Icon className="size-5 shrink-0" />
            <div className="min-w-0 space-y-1">
                {title && <h4 className="font-medium">{title}</h4>}
                <div>{children}</div>
            </div>
        </div>
    );
}
