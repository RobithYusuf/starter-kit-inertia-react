import { useLayoutEffect } from 'react';
import { computePosition } from '@/Utils/position';

/**
 * Keep a floating element (menu, tooltip, ...) attached to its anchor. The
 * floating element must use "position: fixed".
 *
 * @param {Object} options
 * @param {boolean} options.isOpen
 * @param {React.RefObject} options.anchorRef
 * @param {React.RefObject} options.floatingRef
 * @param {'top'|'bottom'|'left'|'right'} options.side
 * @param {'start'|'center'|'end'} options.align
 * @param {number} options.gap - Distance to the anchor in pixels
 * @param {boolean} options.matchWidth - Make the element as wide as the anchor
 */
export function useAnchoredPosition({
    isOpen,
    anchorRef,
    floatingRef,
    side = 'bottom',
    align = 'start',
    gap = 4,
    matchWidth = false,
}) {
    useLayoutEffect(() => {
        const anchor = anchorRef.current;
        const floating = floatingRef.current;

        if (!isOpen || !anchor || !floating) return;

        const update = () => {
            const anchorRect = anchor.getBoundingClientRect();

            if (matchWidth) {
                floating.style.width = `${anchorRect.width}px`;
            }

            const { top, left } = computePosition(
                anchorRect,
                { width: floating.offsetWidth, height: floating.offsetHeight },
                { width: window.innerWidth, height: window.innerHeight },
                { side, align, gap },
            );

            floating.style.top = `${top}px`;
            floating.style.left = `${left}px`;
        };

        update();

        const observer = new ResizeObserver(update);
        observer.observe(anchor);
        observer.observe(floating);

        window.addEventListener('scroll', update, true);
        window.addEventListener('resize', update);

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', update, true);
            window.removeEventListener('resize', update);
        };
    }, [isOpen, anchorRef, floatingRef, side, align, gap, matchWidth]);
}
