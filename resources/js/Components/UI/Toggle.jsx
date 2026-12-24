import { useId, useState } from 'react';

const SIZES = {
    sm: { track: 'h-4 w-8', thumb: 'size-3', on: 'translate-x-4.5' },
    md: { track: 'h-6 w-11', thumb: 'size-5', on: 'translate-x-5.5' },
    lg: { track: 'h-7 w-14', thumb: 'size-6', on: 'translate-x-7.5' },
};

const COLORS = {
    primary: 'bg-primary-600',
    success: 'bg-green-600',
    danger: 'bg-red-600',
    warning: 'bg-yellow-500',
    info: 'bg-blue-600',
};

/**
 * Switch for settings that take effect immediately. Without "onChange" the
 * component manages its own state, and "checked" is the initial value.
 *
 * @param {'left'|'right'} labelPosition
 */
export default function Toggle({
    checked = false,
    onChange,
    disabled = false,
    size = 'md',
    color = 'primary',
    label,
    labelPosition = 'right',
    description,
    className = '',
    id,
    name,
    ...props
}) {
    const [internalChecked, setInternalChecked] = useState(checked);
    const generatedId = useId();
    const toggleId = id ?? generatedId;
    const isChecked = onChange ? checked : internalChecked;
    const styles = SIZES[size] ?? SIZES.md;

    return (
        <div
            className={`inline-flex items-start gap-3 ${labelPosition === 'left' ? 'flex-row-reverse justify-between' : ''} ${className}`}
        >
            <button
                {...props}
                type="button"
                role="switch"
                id={toggleId}
                aria-checked={isChecked}
                aria-describedby={description ? `${toggleId}-description` : undefined}
                disabled={disabled}
                onClick={() => (onChange ? onChange(!checked) : setInternalChecked(!internalChecked))}
                className={`inline-flex shrink-0 items-center rounded-full transition-colors duration-200 disabled:opacity-50 ${styles.track} ${isChecked ? (COLORS[color] ?? COLORS.primary) : 'bg-gray-300'}`}
            >
                <span
                    className={`rounded-full bg-white shadow transition-transform duration-200 ${styles.thumb} ${isChecked ? styles.on : 'translate-x-0.5'}`}
                />
            </button>
            {name && <input type="hidden" name={name} value={isChecked ? '1' : '0'} />}

            {label && (
                <div>
                    <label htmlFor={toggleId} className="block cursor-pointer text-sm font-medium text-gray-900">
                        {label}
                    </label>
                    {description && (
                        <p id={`${toggleId}-description`} className="text-sm text-gray-500">
                            {description}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}
