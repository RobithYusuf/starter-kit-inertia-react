import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useAnchoredPosition } from '@/Hooks/useAnchoredPosition';
import { getTooltipContainer } from '@/Utils/portal';

/**
 * Short explanation that appears on hover and keyboard focus.
 *
 * @param {'top'|'bottom'|'left'|'right'} position
 * @param {number} delay - Milliseconds before it appears
 */
export default function Tooltip({
    children,
    content,
    position = 'top',
    delay = 200,
    className = '',
    disabled = false,
}) {
    const [isVisible, setIsVisible] = useState(false);
    const triggerRef = useRef(null);
    const tooltipRef = useRef(null);
    const timer = useRef(null);
    const id = useId();
    const isOpen = isVisible && !disabled && Boolean(content);

    useAnchoredPosition({
        isOpen,
        anchorRef: triggerRef,
        floatingRef: tooltipRef,
        side: position,
        align: 'center',
        gap: 8,
    });

    useEffect(() => () => clearTimeout(timer.current), []);

    const show = () => {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setIsVisible(true), delay);
    };

    const hide = () => {
        clearTimeout(timer.current);
        setIsVisible(false);
    };

    return (
        <>
            <span
                ref={triggerRef}
                onMouseEnter={show}
                onMouseLeave={hide}
                onFocus={show}
                onBlur={hide}
                onKeyDown={(event) => event.key === 'Escape' && hide()}
                aria-describedby={isOpen ? id : undefined}
                className={`inline-block ${className}`}
            >
                {children}
            </span>

            {isOpen &&
                createPortal(
                    <div
                        ref={tooltipRef}
                        id={id}
                        role="tooltip"
                        className="pointer-events-none fixed max-w-xs animate-fade-in rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white shadow-lg dark:bg-zinc-700"
                    >
                        {content}
                    </div>,
                    getTooltipContainer(),
                )}
        </>
    );
}
