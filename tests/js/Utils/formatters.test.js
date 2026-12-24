import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
    buildQueryString,
    formatCurrency,
    formatDate,
    formatFileSize,
    formatNumber,
    formatPercentage,
    formatRelativeTime,
    getInitials,
    parseQueryString,
    slugify,
    toTitleCase,
    truncateText,
} from '@/Utils/formatters';

describe('formatters', () => {
    beforeEach(() => vi.useFakeTimers({ now: new Date('2026-06-15T12:00:00Z') }));
    afterEach(() => {
        vi.useRealTimers();
        document.documentElement.lang = '';
    });

    it('formats dates in the language of the page', () => {
        document.documentElement.lang = 'en';
        expect(formatDate('2026-01-05')).toBe('January 5, 2026');

        document.documentElement.lang = 'id';
        expect(formatDate('2026-01-05')).toBe('5 Januari 2026');
        expect(formatDate(null)).toBe('');
    });

    it('formats relative times in the past and the future', () => {
        expect(formatRelativeTime('2026-06-15T11:59:58Z', 'en')).toBe('2 seconds ago');
        expect(formatRelativeTime('2026-06-15T10:00:00Z', 'en')).toBe('2 hours ago');
        expect(formatRelativeTime('2026-06-18T12:00:00Z', 'en')).toBe('in 3 days');
        expect(formatRelativeTime('2026-06-15T12:00:00Z', 'en')).toBe('now');
        expect(formatRelativeTime('2026-06-14T12:00:00Z', 'id')).toBe('kemarin');
    });

    it('formats numbers', () => {
        expect(formatNumber(1234567, 'en')).toBe('1,234,567');
        expect(formatNumber(0, 'en')).toBe('0');
        expect(formatNumber(null)).toBe('');
        expect(formatPercentage(0.256, 1, true)).toBe('25.6%');
        expect(formatCurrency(150000).replace(/\s/g, ' ')).toBe('Rp 150.000');
        expect(formatCurrency(9.5, 'USD', 'en-US')).toBe('$9.5');
    });

    it('formats file sizes', () => {
        expect(formatFileSize(0)).toBe('0 Bytes');
        expect(formatFileSize(1536)).toBe('1.5 KB');
        expect(formatFileSize(5 * 1024 * 1024)).toBe('5 MB');
    });

    it('formats text', () => {
        expect(truncateText('Hello world', 5)).toBe('Hello...');
        expect(toTitleCase('super-admin')).toBe('Super Admin');
        expect(getInitials('  John   Ronald Doe ')).toBe('JR');
        expect(slugify('Crème Brûlée!')).toBe('creme-brulee');
    });

    it('converts query strings', () => {
        expect(parseQueryString('?search=a%3Db&page=2')).toEqual({ search: 'a=b', page: '2' });
        expect(parseQueryString('')).toEqual({});
        expect(buildQueryString({ search: 'a b', page: 2, role: '', status: null })).toBe('?search=a+b&page=2');
        expect(buildQueryString({})).toBe('');
    });
});
