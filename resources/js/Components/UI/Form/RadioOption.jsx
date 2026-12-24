import { useId } from 'react';

const VARIANTS = {
    default: 'has-checked:border-primary-600 has-checked:bg-primary-50 dark:has-checked:bg-primary-500/10',
    success: 'has-checked:border-green-600 has-checked:bg-green-50 dark:has-checked:bg-green-500/10',
    danger: 'has-checked:border-red-600 has-checked:bg-red-50 dark:has-checked:bg-red-500/10',
};

const ACCENTS = {
    default: '',
    success: 'accent-green-600',
    danger: 'accent-red-600',
};

/**
 * Radio button with a title and description. Give all options of a group the
 * same "name".
 *
 * @param {function} onChange - Called with the value of this option
 * @param {'default'|'success'|'danger'} variant
 */
export default function RadioOption({
    id,
    name,
    value,
    checked = false,
    onChange,
    title,
    description,
    icon,
    variant = 'default',
    disabled = false,
    className = '',
}) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
        <label
            htmlFor={inputId}
            className={`flex items-start gap-3 rounded-lg border border-gray-200 p-3 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-primary-500 ${VARIANTS[variant] ?? VARIANTS.default} ${disabled ? 'cursor-not-allowed opacity-50' : 'hover:border-gray-300'} ${className}`}
        >
            <input
                type="radio"
                id={inputId}
                name={name}
                value={String(value)}
                checked={checked}
                disabled={disabled}
                onChange={() => onChange?.(value)}
                aria-describedby={description ? `${inputId}-description` : undefined}
                className={`mt-0.5 size-4 shrink-0 focus-visible:outline-none ${ACCENTS[variant] ?? ''}`}
            />
            {icon && <span className="shrink-0 text-gray-400 *:size-5">{icon}</span>}
            <span className="min-w-0">
                <span className="block text-sm font-medium text-gray-900">{title}</span>
                {description && (
                    <span id={`${inputId}-description`} className="mt-0.5 block text-xs text-gray-500">
                        {description}
                    </span>
                )}
            </span>
        </label>
    );
}
