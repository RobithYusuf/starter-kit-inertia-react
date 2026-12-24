/**
 * Dates without a time are handled as "YYYY-MM-DD" strings in local time.
 * Converting them with toISOString() would shift them to another day in every
 * time zone that is not UTC.
 */

export function toDateString(date) {
    const year = String(date.getFullYear()).padStart(4, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

/**
 * @param {Date|string|number|null} value
 * @returns {Date|null} null when the value is empty or not a date
 */
export function parseDate(value) {
    if (value === null || value === undefined || value === '') return null;

    const dateOnly = typeof value === 'string' && /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    const date = dateOnly
        ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
        : new Date(value);

    return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * The six weeks (42 days) that a calendar shows for a month, starting on Sunday.
 *
 * @returns {{date: Date, isCurrentMonth: boolean}[]}
 */
export function getCalendarDays(year, month) {
    const firstWeekday = new Date(year, month, 1).getDay();

    return Array.from({ length: 42 }, (_, index) => {
        const date = new Date(year, month, 1 - firstWeekday + index);

        return { date, isCurrentMonth: date.getMonth() === month };
    });
}
