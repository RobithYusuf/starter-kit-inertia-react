/**
 * Classes shared by everything that looks like a text input.
 */
export function inputClasses({ error, className = '' } = {}) {
    const state = error
        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
        : 'border-gray-300 hover:border-gray-400 focus:border-primary-500 focus:ring-primary-500/20';

    return `w-full rounded-lg border bg-surface py-2.5 text-gray-900 transition-colors placeholder:text-gray-400 focus:ring-3 focus:outline-none disabled:bg-gray-100 disabled:text-gray-500 ${state} ${className}`;
}

/**
 * Attributes that connect an input to the messages rendered by <Field>.
 */
export function fieldAria({ id, error, hint, required }) {
    let describedBy;

    if (error) {
        describedBy = `${id}-error`;
    } else if (hint) {
        describedBy = `${id}-hint`;
    }

    return {
        'aria-describedby': describedBy,
        'aria-invalid': error ? true : undefined,
        'aria-required': required || undefined,
    };
}
