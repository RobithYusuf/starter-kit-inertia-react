import { parseDate } from './dates';

/**
 * Dates and numbers follow the language of the page, which is set by APP_LOCALE
 * in the .env file. Every formatter also accepts an explicit locale.
 */
export function getLocale() {
    return document.documentElement.lang || 'en';
}

/**
 * @param {Date|string|number} date
 * @param {Intl.DateTimeFormatOptions} options
 */
export function formatDate(date, options = {}, locale = getLocale()) {
    const parsed = parseDate(date);

    if (!parsed) return '';

    return new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric', ...options }).format(
        parsed,
    );
}

/** "12 Jan 2026" */
export function formatDateShort(date, locale) {
    return formatDate(date, { month: 'short' }, locale);
}

/** "12 January 2026 at 14:30" */
export function formatDateTime(date, locale) {
    return formatDate(date, { hour: '2-digit', minute: '2-digit' }, locale);
}

const RELATIVE_UNITS = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
    ['second', 1],
];

/** "2 hours ago", "in 3 days" */
export function formatRelativeTime(date, locale = getLocale()) {
    const parsed = parseDate(date);

    if (!parsed) return '';

    const seconds = Math.round((parsed.getTime() - Date.now()) / 1000);
    const [unit, size] = RELATIVE_UNITS.find(([, unitSize]) => Math.abs(seconds) >= unitSize) ?? ['second', 1];

    return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(Math.trunc(seconds / size), unit);
}

export function formatNumber(number, locale = getLocale()) {
    if (number === null || number === undefined) return '';

    return new Intl.NumberFormat(locale).format(number);
}

/** "Rp 150.000" */
export function formatCurrency(amount, currency = 'IDR', locale = 'id-ID') {
    if (amount === null || amount === undefined) return '';

    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: currency === 'IDR' ? 0 : 2,
    }).format(amount);
}

/**
 * @param {number} value
 * @param {number} decimals
 * @param {boolean} isDecimal - true when the value is a fraction (0.5 = 50%)
 */
export function formatPercentage(value, decimals = 0, isDecimal = false) {
    if (value === null || value === undefined) return '';

    return `${(isDecimal ? value * 100 : value).toFixed(decimals)}%`;
}

export function formatFileSize(bytes, decimals = 2) {
    if (bytes === null || bytes === undefined || Number.isNaN(bytes)) return '';
    if (bytes < 1) return '0 Bytes';

    const units = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];
    const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);

    return `${parseFloat((bytes / 1024 ** index).toFixed(decimals))} ${units[index]}`;
}

export function truncateText(text, maxLength = 50) {
    if (!text) return '';

    return text.length <= maxLength ? text : `${text.slice(0, maxLength).trim()}...`;
}

export function capitalize(text) {
    if (!text) return '';

    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

/** "super-admin" becomes "Super Admin" */
export function toTitleCase(text) {
    if (!text) return '';

    return text
        .split(/[\s_-]+/)
        .map(capitalize)
        .join(' ');
}

/** "John Doe" becomes "JD" */
export function getInitials(name, length = 2) {
    if (!name) return '';

    return name
        .trim()
        .split(/\s+/)
        .slice(0, length)
        .map((word) => word.charAt(0).toUpperCase())
        .join('');
}

/** "Crème Brûlée!" becomes "creme-brulee" */
export function slugify(text) {
    if (!text) return '';

    return text
        .normalize('NFKD')
        .replace(/\p{Diacritic}/gu, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

export function parseQueryString(queryString) {
    return Object.fromEntries(new URLSearchParams(queryString ?? ''));
}

/** Empty values are left out: { page: 2, search: '' } becomes "?page=2" */
export function buildQueryString(params) {
    const entries = Object.entries(params ?? {}).filter(
        ([, value]) => value !== null && value !== undefined && value !== '',
    );

    return entries.length > 0 ? `?${new URLSearchParams(entries)}` : '';
}
