import { useId, useRef, useState } from 'react';
import Badge from '../Badge';
import Field from './Field';
import { fieldAria, inputClasses } from './fieldProps';

const VARIANTS = { primary: 'primary', secondary: 'default' };

/**
 * Enter a list of words. Enter, the separator, or leaving the field adds a tag.
 *
 * @param {string[]} value
 * @param {function} onChange - Called with the new array of tags
 * @param {string[]} suggestions
 * @param {function} validateTag - Returns true, or an error message
 * @param {'primary'|'secondary'} tagVariant
 */
export default function TagInput({
    value = [],
    onChange,
    label,
    placeholder = 'Type and press Enter...',
    error,
    hint,
    disabled = false,
    required = false,
    maxTags,
    allowDuplicates = false,
    suggestions = [],
    validateTag,
    tagVariant = 'primary',
    separator = ',',
    className = '',
    id,
    name,
}) {
    const [input, setInput] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [problem, setProblem] = useState('');
    const inputRef = useRef(null);
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const listId = `${inputId}-list`;
    const message = error || problem;
    const isFull = maxTags !== undefined && value.length >= maxTags;

    const matches = suggestions.filter(
        (suggestion) =>
            suggestion.toLowerCase().includes(input.trim().toLowerCase()) &&
            (allowDuplicates || !value.includes(suggestion)),
    );
    const showSuggestions = isFocused && input.trim() !== '' && matches.length > 0;

    const addTags = (candidates) => {
        const tags = [...value];
        let newProblem = '';

        for (const tag of candidates.map((candidate) => candidate.trim()).filter(Boolean)) {
            const validation = validateTag?.(tag) ?? true;

            if (maxTags !== undefined && tags.length >= maxTags) {
                newProblem = `No more than ${maxTags} tags are allowed.`;
            } else if (!allowDuplicates && tags.includes(tag)) {
                newProblem = `"${tag}" has already been added.`;
            } else if (validation !== true) {
                newProblem = validation || `"${tag}" is not valid.`;
            } else {
                tags.push(tag);
            }
        }

        if (tags.length > value.length) {
            onChange?.(tags);
        }

        setInput('');
        setActiveIndex(-1);
        setProblem(newProblem);
    };

    const removeTag = (index) => {
        onChange?.(value.filter((_, tagIndex) => tagIndex !== index));
        setProblem('');
        inputRef.current?.focus();
    };

    const handleChange = (event) => {
        const text = event.target.value;

        if (separator && text.includes(separator)) {
            addTags(text.split(separator));
            return;
        }

        setInput(text);
        setActiveIndex(-1);
        setProblem('');
    };

    const handleKeyDown = (event) => {
        if (event.key === 'Enter' && input.trim() !== '') {
            event.preventDefault();
            addTags([showSuggestions && activeIndex >= 0 ? matches[activeIndex] : input]);
        } else if (event.key === 'Enter') {
            // Do not submit the form while entering tags.
            event.preventDefault();
        } else if (event.key === 'Backspace' && input === '' && value.length > 0) {
            removeTag(value.length - 1);
        } else if (showSuggestions && event.key === 'ArrowDown') {
            event.preventDefault();
            setActiveIndex((activeIndex + 1) % matches.length);
        } else if (showSuggestions && event.key === 'ArrowUp') {
            event.preventDefault();
            setActiveIndex(activeIndex <= 0 ? matches.length - 1 : activeIndex - 1);
        } else if (showSuggestions && event.key === 'Escape') {
            event.stopPropagation();
            setIsFocused(false);
        }
    };

    return (
        <Field
            id={inputId}
            label={label}
            error={message}
            hint={hint}
            required={required}
            className={className}
            aside={
                maxTags !== undefined && (
                    <span className="shrink-0 text-sm text-gray-500">
                        {value.length} / {maxTags}
                    </span>
                )
            }
        >
            {name && value.map((tag, index) => <input key={index} type="hidden" name={`${name}[]`} value={tag} />)}

            {value.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-1.5">
                    {value.map((tag, index) => (
                        <Badge
                            key={`${tag}-${index}`}
                            variant={VARIANTS[tagVariant] ?? VARIANTS.primary}
                            removable={!disabled}
                            onRemove={() => removeTag(index)}
                        >
                            <span className="max-w-40 truncate">{tag}</span>
                        </Badge>
                    ))}
                </div>
            )}

            <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    id={inputId}
                    role="combobox"
                    value={input}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => {
                        setIsFocused(false);

                        if (input.trim() !== '') addTags([input]);
                    }}
                    placeholder={isFull ? '' : placeholder}
                    disabled={disabled}
                    readOnly={isFull}
                    autoComplete="off"
                    aria-autocomplete="list"
                    aria-expanded={showSuggestions}
                    aria-controls={showSuggestions ? listId : undefined}
                    aria-activedescendant={showSuggestions && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
                    {...fieldAria({ id: inputId, error: message, hint, required })}
                    className={inputClasses({ error: message, className: 'px-3 text-sm read-only:bg-gray-100' })}
                />

                {showSuggestions && (
                    <div
                        id={listId}
                        role="listbox"
                        className="absolute z-10 mt-1 max-h-48 w-full animate-fade-in overflow-y-auto rounded-lg border border-gray-200 bg-surface py-1 shadow-lg"
                    >
                        {matches.map((suggestion, index) => (
                            <div
                                key={suggestion}
                                id={`${listId}-${index}`}
                                role="option"
                                aria-selected={index === activeIndex}
                                // Keeps the focus in the input, so onBlur does not add the typed text.
                                onMouseDown={(event) => event.preventDefault()}
                                onClick={() => addTags([suggestion])}
                                onMouseEnter={() => setActiveIndex(index)}
                                className={`px-3 py-2 text-sm text-gray-700 ${index === activeIndex ? 'bg-gray-100' : ''}`}
                            >
                                {suggestion}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Field>
    );
}
