import { ChevronDownIcon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useAnchoredPosition } from '@/Hooks/useAnchoredPosition';
import { useDismiss } from '@/Hooks/useDismiss';
import { getDropdownContainer } from '@/Utils/portal';
import Badge from '../Badge';
import Checkbox from './Checkbox';
import Field from './Field';
import { fieldAria, inputClasses } from './fieldProps';

/**
 * Select more than one option.
 *
 * @param {Array} value - Selected values
 * @param {{value: *, label: string}[]} options
 * @param {function} onChange - Called with the new array of values
 * @param {number} maxItems - Maximum number of options that can be selected
 */
export default function MultiSelect({
    value = [],
    onChange,
    options = [],
    label,
    placeholder = 'Select options',
    searchPlaceholder = 'Search...',
    emptyText = 'No options found',
    error,
    hint,
    disabled = false,
    required = false,
    searchable = true,
    clearable = true,
    maxItems,
    className = '',
    id,
    name,
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const triggerRef = useRef(null);
    const buttonRef = useRef(null);
    const menuRef = useRef(null);
    const generatedId = useId();
    const inputId = id ?? generatedId;

    const isFull = maxItems !== undefined && value.length >= maxItems;
    const visibleOptions = options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()));
    const getLabel = (selected) => options.find((option) => option.value === selected)?.label ?? String(selected);

    const remove = (removed) => onChange?.(value.filter((selected) => selected !== removed));

    const close = () => {
        setIsOpen(false);
        setQuery('');
    };

    useDismiss(isOpen, [triggerRef, menuRef], (event) => {
        close();

        if (event.type === 'keydown') buttonRef.current?.focus();
    });
    useAnchoredPosition({ isOpen, anchorRef: triggerRef, floatingRef: menuRef, matchWidth: true });

    return (
        <Field
            id={inputId}
            label={label}
            error={error}
            hint={hint}
            required={required}
            className={className}
            aside={
                maxItems !== undefined && (
                    <span className="shrink-0 text-sm text-gray-500">
                        {value.length} / {maxItems}
                    </span>
                )
            }
        >
            {name &&
                value.map((selected) => <input key={selected} type="hidden" name={`${name}[]`} value={selected} />)}

            <div
                ref={triggerRef}
                className={inputClasses({
                    error,
                    className: `relative flex min-h-[42px] flex-wrap items-center gap-1.5 py-1.5! pr-16 pl-3 text-sm ${disabled ? 'opacity-60' : ''}`,
                })}
            >
                {/* Covers the whole field, the badges are placed on top of it. */}
                <button
                    ref={buttonRef}
                    type="button"
                    id={inputId}
                    disabled={disabled}
                    onClick={() => (isOpen ? close() : setIsOpen(true))}
                    aria-haspopup="dialog"
                    aria-expanded={isOpen}
                    aria-label={`${label ?? placeholder}, ${value.length} selected`}
                    {...fieldAria({ id: inputId, error, hint })}
                    className="absolute inset-0 rounded-lg"
                />

                {value.length === 0 && <span className="text-gray-400">{placeholder}</span>}
                {value.map((selected) => (
                    <Badge
                        key={selected}
                        variant="primary"
                        className="relative"
                        removable={!disabled}
                        onRemove={() => remove(selected)}
                    >
                        {getLabel(selected)}
                    </Badge>
                ))}

                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center gap-1 text-gray-400">
                    {clearable && value.length > 0 && !disabled && (
                        <button
                            type="button"
                            onClick={() => onChange?.([])}
                            className="pointer-events-auto rounded p-1 transition-colors hover:text-gray-600"
                            aria-label="Clear selection"
                        >
                            <XMarkIcon strokeWidth={2} className="size-4" />
                        </button>
                    )}
                    <ChevronDownIcon
                        strokeWidth={2}
                        className={`size-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                </span>
            </div>

            {isOpen &&
                createPortal(
                    <div
                        ref={menuRef}
                        role="dialog"
                        aria-label={label ?? placeholder}
                        className="fixed animate-fade-in overflow-hidden rounded-lg border border-gray-200 bg-surface shadow-lg"
                    >
                        {searchable && (
                            <div className="relative border-b border-gray-200 p-2">
                                <MagnifyingGlassIcon className="absolute top-1/2 left-4.5 size-4 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="text"
                                    autoFocus
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    placeholder={searchPlaceholder}
                                    aria-label={searchPlaceholder}
                                    className={inputClasses({ className: 'py-1.5! pr-3 pl-8 text-sm' })}
                                />
                            </div>
                        )}

                        <div className="max-h-60 space-y-2.5 overflow-y-auto p-3">
                            {visibleOptions.map((option) => {
                                const isSelected = value.includes(option.value);

                                return (
                                    <Checkbox
                                        key={option.value}
                                        size="sm"
                                        label={option.label}
                                        checked={isSelected}
                                        disabled={option.disabled || (isFull && !isSelected)}
                                        onChange={(checked) =>
                                            checked ? onChange?.([...value, option.value]) : remove(option.value)
                                        }
                                    />
                                );
                            })}

                            {visibleOptions.length === 0 && (
                                <p className="py-4 text-center text-sm text-gray-500">{emptyText}</p>
                            )}
                        </div>
                    </div>,
                    getDropdownContainer(),
                )}
        </Field>
    );
}
