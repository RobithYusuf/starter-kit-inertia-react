import { router } from '@inertiajs/react';
import { useState } from 'react';
import ConfirmModal from '@/Components/UI/ConfirmModal';

/**
 * Ask for confirmation, then send a DELETE request.
 *
 * @param {string|null} url - The modal is open while there is a URL
 */
export default function DeleteModal({ url, onClose, title, message }) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleConfirm = () =>
        router.delete(url, {
            preserveScroll: true,
            onStart: () => setIsDeleting(true),
            onFinish: () => {
                setIsDeleting(false);
                onClose();
            },
        });

    return (
        <ConfirmModal
            isOpen={Boolean(url)}
            onClose={onClose}
            onConfirm={handleConfirm}
            loading={isDeleting}
            title={title}
            message={message}
            confirmText="Delete"
        />
    );
}
