import { useId } from 'react';
import Field from './Field';
import { fieldAria, inputClasses } from './fieldProps';

const RESIZE = {
    none: 'resize-none',
    vertical: 'resize-y',
    horizontal: 'resize-x',
    both: 'resize',
};

/**
 * Multi-line text input.
 *
 * @param {boolean} showCount - Show the number of characters, requires "value"
 * @param {'none'|'vertical'|'horizontal'|'both'} resize
 */
export default function Textarea({
    label,
    error,
    hint,
    required = false,
    rows = 4,
    maxLength,
    showCount = false,
    resize = 'vertical',
    className = '',
    containerClassName = '',
    value,
    id,
    ...props
}) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
        <Field
            id={inputId}
            label={label}
            error={error}
            hint={hint}
            required={required}
            className={containerClassName}
            aside={
                showCount && (
                    <span className="shrink-0 text-sm text-gray-500">
                        {value?.length ?? 0}
                        {maxLength ? ` / ${maxLength}` : ''}
                    </span>
                )
            }
        >
            <textarea
                {...props}
                {...fieldAria({ id: inputId, error, hint, required })}
                id={inputId}
                rows={rows}
                maxLength={maxLength}
                value={value}
                className={inputClasses({
                    error,
                    className: `block px-3 ${RESIZE[resize] ?? RESIZE.vertical} ${className}`,
                })}
            />
        </Field>
    );
}
