import { useId } from 'react';
import Field from './Field';
import { fieldAria, inputClasses } from './fieldProps';

/**
 * Text input. Other props, such as "type" and "placeholder", are passed on to
 * the <input> element.
 *
 * @param {React.ReactNode} icon - Shown on the left
 * @param {React.ReactNode} rightIcon - Shown on the right
 */
export default function TextInput({
    label,
    error,
    hint,
    icon,
    rightIcon,
    required = false,
    className = '',
    containerClassName = '',
    id,
    ...props
}) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
        <Field id={inputId} label={label} error={error} hint={hint} required={required} className={containerClassName}>
            <div className="relative">
                {icon && <InputIcon className="left-0">{icon}</InputIcon>}
                <input
                    type="text"
                    {...props}
                    {...fieldAria({ id: inputId, error, hint, required })}
                    id={inputId}
                    className={inputClasses({
                        error,
                        className: `${icon ? 'pl-11' : 'pl-3'} ${rightIcon ? 'pr-11' : 'pr-3'} ${className}`,
                    })}
                />
                {rightIcon && <InputIcon className="right-0">{rightIcon}</InputIcon>}
            </div>
        </Field>
    );
}

function InputIcon({ children, className }) {
    return (
        <span
            className={`pointer-events-none absolute inset-y-0 flex w-11 items-center justify-center text-gray-400 *:size-5 ${className}`}
        >
            {children}
        </span>
    );
}
