import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useAnchoredPosition } from '@/Hooks/useAnchoredPosition';
import { useDismiss } from '@/Hooks/useDismiss';
import { getCalendarDays, parseDate, toDateString } from '@/Utils/dates';
import { formatDate, getLocale } from '@/Utils/formatters';
import { getDropdownContainer } from '@/Utils/portal';
import Field from './Field';
import { fieldAria, inputClasses } from './fieldProps';

/**
 * Calendar for a date without a time.
 *
 * @param {string} value - "YYYY-MM-DD", or an empty string
 * @param {function} onChange - Called with "YYYY-MM-DD", or an empty string
 * @param {string|Date} minDate
 * @param {string|Date} maxDate
 * @param {Intl.DateTimeFormatOptions} format - How the selected date is shown
 * @param {string} locale - Language of the calendar, follows the page by default
 */
export default function DatePicker({
    value,
    onChange,
    label,
    placeholder = 'Select a date',
    todayText = 'Today',
    error,
    hint,
    disabled = false,
    required = false,
    minDate,
    maxDate,
    format = { day: '2-digit', month: 'short', year: 'numeric' },
    locale = getLocale(),
    className = '',
    id,
    name,
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [month, setMonth] = useState(() => parseDate(value) ?? new Date());
    const triggerRef = useRef(null);
    const buttonRef = useRef(null);
    const calendarRef = useRef(null);
    const generatedId = useId();
    const inputId = id ?? generatedId;

    // "YYYY-MM-DD" strings sort in chronological order.
    const min = parseDate(minDate) && toDateString(parseDate(minDate));
    const max = parseDate(maxDate) && toDateString(parseDate(maxDate));
    const today = toDateString(new Date());
    const selected = parseDate(value) && toDateString(parseDate(value));
    const isSelectable = (date) => (!min || date >= min) && (!max || date <= max);

    const days = getCalendarDays(month.getFullYear(), month.getMonth());
    const weekdayFormat = new Intl.DateTimeFormat(locale, { weekday: 'short' });

    const open = () => {
        setMonth(parseDate(value) ?? new Date());
        setIsOpen(true);
    };

    const closeAndFocusTrigger = () => {
        setIsOpen(false);
        buttonRef.current?.focus();
    };

    const select = (date) => {
        onChange?.(date);
        closeAndFocusTrigger();
    };

    const changeMonth = (offset) => setMonth(new Date(month.getFullYear(), month.getMonth() + offset, 1));

    useDismiss(isOpen, [triggerRef, calendarRef], (event) =>
        event.type === 'keydown' ? closeAndFocusTrigger() : setIsOpen(false),
    );
    useAnchoredPosition({ isOpen, anchorRef: triggerRef, floatingRef: calendarRef });

    return (
        <Field id={inputId} label={label} error={error} hint={hint} required={required} className={className}>
            {name && <input type="hidden" name={name} value={selected ?? ''} />}

            <div ref={triggerRef} className="relative">
                <button
                    ref={buttonRef}
                    type="button"
                    id={inputId}
                    disabled={disabled}
                    onClick={() => (isOpen ? setIsOpen(false) : open())}
                    aria-haspopup="dialog"
                    aria-expanded={isOpen}
                    {...fieldAria({ id: inputId, error, hint })}
                    className={inputClasses({
                        error,
                        className: 'flex h-[42px] items-center gap-2 px-3 py-0! text-left text-sm disabled:opacity-60',
                    })}
                >
                    <CalendarIcon className="size-5 shrink-0 text-gray-400" />
                    <span className={selected ? '' : 'text-gray-400'}>
                        {selected ? formatDate(selected, format, locale) : placeholder}
                    </span>
                </button>

                {selected && !disabled && !required && (
                    <button
                        type="button"
                        onClick={() => onChange?.('')}
                        className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-lg text-gray-400 transition-colors hover:text-gray-600"
                        aria-label="Clear date"
                    >
                        <XMarkIcon strokeWidth={2} className="size-4" />
                    </button>
                )}
            </div>

            {isOpen &&
                createPortal(
                    <div
                        ref={calendarRef}
                        role="dialog"
                        aria-label={label ?? placeholder}
                        className="fixed w-80 animate-fade-in rounded-xl border border-gray-200 bg-surface p-4 shadow-xl"
                    >
                        <div className="mb-3 flex items-center justify-between">
                            <MonthButton
                                onClick={() => changeMonth(-1)}
                                label="Previous month"
                                icon={ChevronLeftIcon}
                            />
                            <span className="font-semibold text-gray-900" aria-live="polite">
                                {formatDate(month, { day: undefined }, locale)}
                            </span>
                            <MonthButton onClick={() => changeMonth(1)} label="Next month" icon={ChevronRightIcon} />
                        </div>

                        <div className="grid grid-cols-7 justify-items-center gap-1">
                            {days.slice(0, 7).map(({ date }) => (
                                <span key={date.getDay()} className="py-2 text-xs font-medium text-gray-500">
                                    {weekdayFormat.format(date)}
                                </span>
                            ))}

                            {days.map(({ date, isCurrentMonth }) => {
                                const day = toDateString(date);
                                const isSelected = day === selected;
                                const color = isCurrentMonth ? 'text-gray-700' : 'text-gray-400';

                                return (
                                    <button
                                        key={day}
                                        type="button"
                                        disabled={!isSelectable(day)}
                                        onClick={() => select(day)}
                                        aria-label={formatDate(date, { weekday: 'long' }, locale)}
                                        aria-pressed={isSelected}
                                        aria-current={day === today ? 'date' : undefined}
                                        className={`size-9 rounded-lg text-sm transition-colors disabled:opacity-30 ${isSelected ? 'bg-primary-600 text-white' : `${color} enabled:hover:bg-gray-100`} ${day === today && !isSelected ? 'ring-2 ring-primary-500 ring-inset' : ''}`}
                                    >
                                        {date.getDate()}
                                    </button>
                                );
                            })}
                        </div>

                        {isSelectable(today) && (
                            <button
                                type="button"
                                onClick={() => select(today)}
                                className="mt-3 w-full rounded-lg py-2 text-sm font-medium text-primary-600 transition-colors hover:bg-gray-100 dark:text-primary-400"
                            >
                                {todayText}
                            </button>
                        )}
                    </div>,
                    getDropdownContainer(),
                )}
        </Field>
    );
}

function MonthButton({ onClick, label, icon: Icon }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100"
            aria-label={label}
        >
            <Icon className="size-5" />
        </button>
    );
}
