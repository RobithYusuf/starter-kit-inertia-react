import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCalendarDays, parseDate, toDateString } from '@/Utils/dates';

describe('dates', () => {
    afterEach(() => vi.unstubAllEnvs());

    it.each(['Asia/Jakarta', 'UTC', 'America/New_York'])('keeps the same day in %s', (timeZone) => {
        vi.stubEnv('TZ', timeZone);

        expect(toDateString(parseDate('2026-03-01'))).toBe('2026-03-01');
        expect(toDateString(new Date(2026, 0, 1, 0, 30))).toBe('2026-01-01');
        expect(toDateString(new Date(2026, 11, 31, 23, 30))).toBe('2026-12-31');
    });

    it.each([null, undefined, '', 'not a date'])('returns null for %s', (value) => {
        expect(parseDate(value)).toBeNull();
    });

    it('returns six full weeks around a month', () => {
        const days = getCalendarDays(2026, 1);

        expect(days).toHaveLength(42);
        expect(days[0].date.getDay()).toBe(0);
        expect(days.filter((day) => day.isCurrentMonth)).toHaveLength(28);
    });
});
