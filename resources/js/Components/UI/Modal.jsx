import { XMarkIcon } from '@heroicons/react/24/outline';
import { useEffect, useEffectEvent, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { getModalContainer } from '@/Utils/portal';

const SIZES = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full',
};

const FOCUSABLE =
    'a[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]';

/**
 * Dialog on top of the page.
 *
 * @param {boolean} isOpen
 * @param {function} onClose
 * @param {string} title
 * @param {string} label - Name for screen readers when there is no title
 * @param {'sm'|'md'|'lg'|'xl'|'full'} size
 * @param {React.ReactNode} footer
 */
export default function Modal({ isOpen = false, ...props }) {
    return isOpen ? createPortal(<Dialog {...props} />, getModalContainer()) : null;
}

function Dialog({
    onClose,
    title,
    label,
    children,
    size = 'md',
    closeOnOverlay = true,
    closeOnEscape = true,
    showCloseButton = true,
    className = '',
    footer,
}) {
    const dialogRef = useRef(null);
    const titleId = useId();

    // An effect event always sees the latest props, so the effect below only
    // runs when the dialog opens. Otherwise every render would steal the focus.
    const handleKeyDown = useEffectEvent((event) => {
        if (event.key === 'Escape' && closeOnEscape) {
            onClose?.();
        }

        if (event.key === 'Tab') {
            trapFocus(event, dialogRef.current);
        }
    });

    useEffect(() => {
        const previouslyFocused = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        const listener = (event) => handleKeyDown(event);

        if (!dialogRef.current.contains(document.activeElement)) {
            dialogRef.current.focus();
        }

        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', listener);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', listener);
            previouslyFocused?.focus?.();
        };
    }, []);

    return (
        <div
            className="fixed inset-0 flex animate-fade-in items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && closeOnOverlay) {
                    onClose?.();
                }
            }}
        >
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={title ? titleId : undefined}
                aria-label={title ? undefined : label}
                tabIndex={-1}
                className={`relative flex max-h-full w-full animate-scale-in flex-col rounded-xl bg-surface shadow-2xl focus:outline-none ${SIZES[size] ?? SIZES.md} ${className}`}
            >
                {(title || showCloseButton) && (
                    <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                        <h3 id={titleId} className="text-lg font-semibold text-gray-900">
                            {title}
                        </h3>
                        {showCloseButton && (
                            <button
                                type="button"
                                onClick={onClose}
                                className="-mr-2 rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                                aria-label="Close"
                            >
                                <XMarkIcon className="size-5" />
                            </button>
                        )}
                    </div>
                )}

                <div className="overflow-y-auto px-6 py-4">{children}</div>

                {footer && (
                    <div className="flex items-center justify-end gap-3 rounded-b-xl border-t border-gray-200 bg-gray-50 px-6 py-4">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
}

function trapFocus(event, dialog) {
    const elements = [...dialog.querySelectorAll(FOCUSABLE)];

    if (elements.length === 0) {
        event.preventDefault();
        return;
    }

    const first = elements[0];
    const last = elements.at(-1);
    const active = document.activeElement;

    if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
    }
}
