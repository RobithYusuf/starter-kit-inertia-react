import { describe, expect, it } from 'vitest';
import { computePosition } from '@/Utils/position';

const viewport = { width: 1000, height: 800 };
const floating = { width: 200, height: 100 };

function rect(left, top, width = 100, height = 40) {
    return { left, top, width, height, right: left + width, bottom: top + height };
}

describe('computePosition', () => {
    it('places the element on the requested side', () => {
        const anchor = rect(400, 400);

        expect(computePosition(anchor, floating, viewport)).toEqual({ top: 444, left: 400, side: 'bottom' });
        expect(computePosition(anchor, floating, viewport, { align: 'end' }).left).toBe(300);
        expect(computePosition(anchor, floating, viewport, { side: 'top', align: 'center' })).toEqual({
            top: 296,
            left: 350,
            side: 'top',
        });
        expect(computePosition(anchor, floating, viewport, { side: 'left' }).left).toBe(196);
    });

    it('uses the opposite side when there is not enough space', () => {
        expect(computePosition(rect(400, 750), floating, viewport).side).toBe('top');
        expect(computePosition(rect(400, 10), floating, viewport, { side: 'top' }).side).toBe('bottom');
    });

    it('stays inside the viewport', () => {
        expect(computePosition(rect(950, 400), floating, viewport).left).toBe(792);
        expect(computePosition(rect(0, 400), floating, viewport, { align: 'end' }).left).toBe(8);
    });
});
