import { useEffect, useEffectEvent } from 'react';

/**
 * Close a popup when the user presses Escape or clicks outside of all refs.
 */
export function useDismiss(isOpen, refs, onDismiss) {
    const handlePointerDown = useEffectEvent((event) => {
        if (!refs.some((ref) => ref.current?.contains(event.target))) {
            onDismiss(event);
        }
    });

    const handleKeyDown = useEffectEvent((event) => {
        if (event.key === 'Escape') {
            // Only close the popup, not the modal it is in.
            event.stopPropagation();
            onDismiss(event);
        }
    });

    useEffect(() => {
        if (!isOpen) return;

        const onPointerDown = (event) => handlePointerDown(event);
        const onKeyDown = (event) => handleKeyDown(event);

        document.addEventListener('pointerdown', onPointerDown);
        document.addEventListener('keydown', onKeyDown, true);

        return () => {
            document.removeEventListener('pointerdown', onPointerDown);
            document.removeEventListener('keydown', onKeyDown, true);
        };
    }, [isOpen]);
}
