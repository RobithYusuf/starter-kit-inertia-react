import { CheckIcon, ChevronDownIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useAnchoredPosition } from '@/Hooks/useAnchoredPosition';
import { useDismiss } from '@/Hooks/useDismiss';
import { getDropdownContainer } from '@/Utils/portal';
import Field from './Field';
import { fieldAria, inputClasses } from './fieldProps';

const SIZES = {
    sm: 'h-9 text-sm',
    md: 'h-[42px] text-sm',
    lg: 'h-12 text-base',
};

/**
 * Select with optional search.
 *
 * @param {(string|{value: *, label: string, disabled?: boolean})[]} options
 * @param {function} onChange - Called with (value, option)
 * @param {boolean} searchable - Show a search field above the options
 */
export default function Select({
    id,
    name,
    value = '',
    onChange,
    label,
    ariaLabel,
    options = [],
    placeholder = 'Select an option',
    searchPlaceholder = 'Search...',
    emptyText = 'No options found',
    error,
    hint,
    required = false,
    disabled = false,
    searchable = false,
    size = 'md',
    icon,
    className = '',
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(-1);
    const triggerRef = useRef(null);
    const menuRef = useRef(null);
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const listId = `${inputId}-list`;

    const allOptions = options.map((option) =>
        typeof option === 'object' ? option : { value: option, label: String(option) },
    );
    const visibleOptions = allOptions.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()));
    const selected = allOptions.find((option) => option.value === value);

    const open = () => {
        setQuery('');
        setActiveIndex(allOptions.findIndex((option) => option.value === value));
        setIsOpen(true);
    };

    const close = () => setIsOpen(false);

    const closeAndFocusTrigger = () => {
        close();
        triggerRef.current?.focus();
    };

    const select = (option) => {
        if (!option || option.disabled) return;

        onChange?.(option.value, option);
        closeAndFocusTrigger();
    };

    useDismiss(isOpen, [triggerRef, menuRef], (event) => (event.type === 'keydown' ? closeAndFocusTrigger() : close()));
    useAnchoredPosition({ isOpen, anchorRef: triggerRef, floatingRef: menuRef, matchWidth: true });

    useEffect(() => {
        if (isOpen && activeIndex >= 0) {
            document.getElementById(`${listId}-${activeIndex}`)?.scrollIntoView?.({ block: 'nearest' });
        }
    }, [isOpen, activeIndex, listId]);

    const handleKeyDown = (event) => {
        if (!isOpen) {
            if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
                event.preventDefault();
                open();
            }

            return;
        }

        if (event.key === 'Tab') {
            close();
        } else if (event.key === 'Enter' || (event.key === ' ' && !searchable)) {
            event.preventDefault();
            select(visibleOptions[activeIndex]);
        } else if (event.key === 'ArrowDown') {
            event.preventDefault();
            setActiveIndex(Math.min(activeIndex + 1, visibleOptions.length - 1));
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            setActiveIndex(Math.max(activeIndex - 1, 0));
        }
    };

    const activeDescendant = isOpen && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined;

    return (
        <Field id={inputId} label={label} error={error} hint={hint} required={required} className={className}>
            {name && <input type="hidden" name={name} value={value ?? ''} />}

            <button
                ref={triggerRef}
                type="button"
                id={inputId}
                role="combobox"
                disabled={disabled}
                onClick={() => (isOpen ? close() : open())}
                onKeyDown={handleKeyDown}
                aria-label={ariaLabel}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                aria-controls={isOpen ? listId : undefined}
                aria-activedescendant={activeDescendant}
                {...fieldAria({ id: inputId, error, hint, required })}
                className={inputClasses({
                    error,
                    className: `flex items-center gap-2 px-3 py-0! text-left disabled:opacity-60 ${SIZES[size] ?? SIZES.md}`,
                })}
            >
                {icon && <span className="shrink-0 text-gray-400 *:size-5">{icon}</span>}
                <span className={`flex-1 truncate ${selected ? '' : 'text-gray-400'}`}>
                    {selected?.label ?? placeholder}
                </span>
                <ChevronDownIcon
                    strokeWidth={2}
                    className={`size-4 shrink-0 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>

            {isOpen &&
                createPortal(
                    <div
                        ref={menuRef}
                        className="fixed animate-fade-in overflow-hidden rounded-lg border border-gray-200 bg-surface shadow-lg"
                    >
                        {searchable && (
                            <div className="relative border-b border-gray-200 p-2">
                                <MagnifyingGlassIcon className="absolute top-1/2 left-4.5 size-4 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="text"
                                    autoFocus
                                    value={query}
                                    onChange={(event) => {
                                        setQuery(event.target.value);
                                        setActiveIndex(0);
                                    }}
                                    onKeyDown={handleKeyDown}
                                    placeholder={searchPlaceholder}
                                    aria-label={searchPlaceholder}
                                    aria-controls={listId}
                                    aria-activedescendant={activeDescendant}
                                    className={inputClasses({ className: 'py-1.5! pr-3 pl-8 text-sm' })}
                                />
                            </div>
                        )}

                        <div
                            id={listId}
                            role="listbox"
                            aria-labelledby={label ? `${inputId}-label` : undefined}
                            aria-label={label ? undefined : (ariaLabel ?? placeholder)}
                            className="max-h-60 overflow-y-auto py-1"
                        >
                            {visibleOptions.map((option, index) => {
                                const isSelected = option.value === value;

                                return (
                                    <div
                                        key={option.value}
                                        id={`${listId}-${index}`}
                                        role="option"
                                        aria-selected={isSelected}
                                        aria-disabled={option.disabled || undefined}
                                        onClick={() => select(option)}
                                        onMouseEnter={() => setActiveIndex(index)}
                                        className={`flex items-center justify-between gap-2 px-3 py-2 text-sm ${index === activeIndex ? 'bg-gray-100' : ''} ${isSelected ? 'font-medium text-primary-700 dark:text-primary-300' : 'text-gray-700'} ${option.disabled ? 'cursor-not-allowed opacity-50' : ''}`}
                                    >
                                        <span className="truncate">{option.label}</span>
                                        {isSelected && <CheckIcon strokeWidth={2} className="size-4 shrink-0" />}
                                    </div>
                                );
                            })}

                            {visibleOptions.length === 0 && (
                                <p className="px-3 py-6 text-center text-sm text-gray-500">{emptyText}</p>
                            )}
                        </div>
                    </div>,
                    getDropdownContainer(),
                )}
        </Field>
    );
}
