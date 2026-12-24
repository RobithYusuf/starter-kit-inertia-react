import { useId } from 'react';
import { FieldError } from './Field';

const SIZES = {
    sm: 'size-4',
    md: 'size-5',
    lg: 'size-6',
};

/**
 * @param {function} onChange - Called with (checked, event)
 */
export default function Checkbox({
    id,
    checked = false,
    onChange,
    label,
    description,
    disabled = false,
    error,
    size = 'md',
    className = '',
    ...props
}) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
        <div className={`flex items-start gap-2.5 ${className}`}>
            <input
                {...props}
                type="checkbox"
                id={inputId}
                checked={checked}
                disabled={disabled}
                onChange={(event) => onChange?.(event.target.checked, event)}
                aria-describedby={description ? `${inputId}-description` : undefined}
                aria-invalid={error ? true : undefined}
                className={`shrink-0 rounded disabled:opacity-50 ${SIZES[size] ?? SIZES.md}`}
            />

            {(label || description || error) && (
                <div>
                    {label && (
                        <label
                            htmlFor={inputId}
                            className={`block text-sm font-medium text-gray-700 ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                        >
                            {label}
                        </label>
                    )}
                    {description && (
                        <p id={`${inputId}-description`} className="mt-0.5 text-xs text-gray-500">
                            {description}
                        </p>
                    )}
                    <FieldError>{error}</FieldError>
                </div>
            )}
        </div>
    );
}
