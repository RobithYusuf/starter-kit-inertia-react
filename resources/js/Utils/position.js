const VIEWPORT_PADDING = 8;

const OPPOSITE_SIDE = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

function clamp(value, max) {
    return Math.max(VIEWPORT_PADDING, Math.min(value, max - VIEWPORT_PADDING));
}

/**
 * Calculate where to place a floating element next to an anchor. It switches
 * to the opposite side when there is not enough space, and always stays inside
 * the viewport.
 *
 * @param {DOMRect} anchor
 * @param {{width: number, height: number}} floating
 * @param {{width: number, height: number}} viewport
 * @returns {{top: number, left: number, side: string}}
 */
export function computePosition(anchor, floating, viewport, { side = 'bottom', align = 'start', gap = 4 } = {}) {
    const space = {
        top: anchor.top,
        bottom: viewport.height - anchor.bottom,
        left: anchor.left,
        right: viewport.width - anchor.right,
    };
    const isVertical = side === 'top' || side === 'bottom';
    const requiredSpace = (isVertical ? floating.height : floating.width) + gap + VIEWPORT_PADDING;
    const opposite = OPPOSITE_SIDE[side];
    const finalSide = space[side] < requiredSpace && space[opposite] > space[side] ? opposite : side;

    const alignOn = (start, anchorSize, floatingSize) =>
        ({
            start,
            center: start + (anchorSize - floatingSize) / 2,
            end: start + anchorSize - floatingSize,
        })[align];

    let top;
    let left;

    if (isVertical) {
        top = finalSide === 'top' ? anchor.top - floating.height - gap : anchor.bottom + gap;
        left = alignOn(anchor.left, anchor.width, floating.width);
    } else {
        top = alignOn(anchor.top, anchor.height, floating.height);
        left = finalSide === 'left' ? anchor.left - floating.width - gap : anchor.right + gap;
    }

    return {
        top: clamp(top, viewport.height - floating.height),
        left: clamp(left, viewport.width - floating.width),
        side: finalSide,
    };
}
