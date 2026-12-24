import {
    CheckCircleIcon,
    ExclamationCircleIcon,
    ExclamationTriangleIcon,
    InformationCircleIcon,
    XMarkIcon,
} from '@heroicons/react/24/outline';
import { useEffect, useEffectEvent, useState } from 'react';
import { useAlert } from '@/Contexts/AlertContext';

const LEAVE_DURATION = 200;

const TYPES = {
    success: { icon: CheckCircleIcon, color: 'text-green-600 dark:text-green-400' },
    error: { icon: ExclamationCircleIcon, color: 'text-red-600 dark:text-red-400' },
    warning: { icon: ExclamationTriangleIcon, color: 'text-yellow-600 dark:text-yellow-400' },
    info: { icon: InformationCircleIcon, color: 'text-blue-600 dark:text-blue-400' },
};

const POSITIONS = {
    'top-left': 'top-4 left-4',
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
    'bottom-right': 'right-4 bottom-4',
};

function Alert({ message, type, duration, onClose }) {
    const [isLeaving, setIsLeaving] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const { icon: Icon, color } = TYPES[type] ?? TYPES.info;
    const close = useEffectEvent(onClose);

    useEffect(() => {
        if (isPaused || isLeaving || duration <= 0) return;

        const timer = setTimeout(() => setIsLeaving(true), duration);

        return () => clearTimeout(timer);
    }, [duration, isPaused, isLeaving]);

    useEffect(() => {
        if (!isLeaving) return;

        const timer = setTimeout(() => close(), LEAVE_DURATION);

        return () => clearTimeout(timer);
    }, [isLeaving]);

    return (
        <div
            role={type === 'error' ? 'alert' : 'status'}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className={`pointer-events-auto flex w-full animate-slide-in-up items-start gap-3 rounded-lg border border-gray-200 bg-surface p-4 shadow-lg transition-opacity duration-200 ${isLeaving ? 'opacity-0' : ''}`}
        >
            <Icon className={`size-5 shrink-0 ${color}`} />
            <p className="min-w-0 flex-1 text-sm font-medium break-words text-gray-800">{message}</p>
            <button
                type="button"
                onClick={() => setIsLeaving(true)}
                className="shrink-0 rounded text-gray-400 transition-colors hover:text-gray-600"
                aria-label="Close"
            >
                <XMarkIcon className="size-5" />
            </button>
        </div>
    );
}

/**
 * Shows the notifications of the AlertContext. Rendered once in app.jsx.
 */
export default function AlertContainer() {
    const { alerts, removeAlert, position } = useAlert();

    return (
        <div
            className={`pointer-events-none fixed z-[130] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3 ${POSITIONS[position]}`}
        >
            {alerts.map((alert) => (
                <Alert key={alert.id} {...alert} onClose={() => removeAlert(alert.id)} />
            ))}
        </div>
    );
}
