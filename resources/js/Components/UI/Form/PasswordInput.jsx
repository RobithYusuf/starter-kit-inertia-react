import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { useId, useState } from 'react';
import Field from './Field';
import { fieldAria, inputClasses } from './fieldProps';

/**
 * Password input with a button to show what was typed.
 */
export default function PasswordInput({
    label,
    error,
    hint,
    required = false,
    className = '',
    containerClassName = '',
    id,
    ...props
}) {
    const [isVisible, setIsVisible] = useState(false);
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const Icon = isVisible ? EyeSlashIcon : EyeIcon;

    return (
        <Field id={inputId} label={label} error={error} hint={hint} required={required} className={containerClassName}>
            <div className="relative">
                <input
                    {...props}
                    {...fieldAria({ id: inputId, error, hint, required })}
                    id={inputId}
                    type={isVisible ? 'text' : 'password'}
                    className={inputClasses({ error, className: `pr-11 pl-3 ${className}` })}
                />
                <button
                    type="button"
                    onClick={() => setIsVisible(!isVisible)}
                    className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-lg text-gray-400 transition-colors hover:text-gray-600 focus-visible:-outline-offset-2"
                    aria-label={isVisible ? 'Hide password' : 'Show password'}
                >
                    <Icon className="size-5" />
                </button>
            </div>
        </Field>
    );
}
