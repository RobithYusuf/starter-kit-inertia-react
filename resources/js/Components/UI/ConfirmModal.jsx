import { ExclamationTriangleIcon, InformationCircleIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import Button from './Button';
import Modal from './Modal';

const VARIANTS = {
    danger: {
        icon: TrashIcon,
        color: 'bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-400',
        button: 'danger',
    },
    warning: {
        icon: ExclamationTriangleIcon,
        color: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-500/15 dark:text-yellow-400',
        button: 'primary',
    },
    info: {
        icon: InformationCircleIcon,
        color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400',
        button: 'primary',
    },
};

/**
 * Ask for confirmation before an action.
 *
 * @param {function} onConfirm - May return a promise, the button shows a spinner until it settles
 * @param {boolean} loading - Alternative to a promise, e.g. for Inertia visits
 */
export default function ConfirmModal({
    isOpen = false,
    onClose,
    onConfirm,
    title = 'Are you sure?',
    message = 'This action cannot be undone.',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    variant = 'danger',
    loading = false,
    icon,
}) {
    const [isPending, setIsPending] = useState(false);
    const { icon: Icon, color, button } = VARIANTS[variant] ?? VARIANTS.danger;
    const isBusy = isPending || loading;

    const handleConfirm = async () => {
        setIsPending(true);

        try {
            await onConfirm?.();
        } finally {
            setIsPending(false);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            size="sm"
            label={title}
            showCloseButton={false}
            closeOnOverlay={!isBusy}
            closeOnEscape={!isBusy}
        >
            <div className="py-4 text-center">
                <div className={`mx-auto mb-4 flex size-14 items-center justify-center rounded-full ${color}`}>
                    {icon ?? <Icon className="size-6" />}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>
                <p className="mb-6 text-gray-600">{message}</p>
                <div className="flex justify-center gap-3">
                    <Button variant="secondary" onClick={onClose} disabled={isBusy}>
                        {cancelText}
                    </Button>
                    <Button variant={button} onClick={handleConfirm} loading={isBusy}>
                        {confirmText}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
