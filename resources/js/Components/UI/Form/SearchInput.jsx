import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Spinner from '../Spinner';
import { inputClasses } from './fieldProps';

/**
 * @param {function} onChange - Called with (value, event)
 * @param {boolean} loading - Shows a spinner instead of the search icon
 */
export default function SearchInput({
    value = '',
    onChange,
    placeholder = 'Search...',
    label = placeholder,
    loading = false,
    className = '',
    ...props
}) {
    return (
        <div className={`relative ${className}`}>
            <span className="pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center text-gray-400">
                {loading ? (
                    <Spinner size="sm" color="current" />
                ) : (
                    <MagnifyingGlassIcon className="size-4" strokeWidth={2} />
                )}
            </span>
            <input
                {...props}
                type="text"
                inputMode="search"
                role="searchbox"
                value={value}
                onChange={(event) => onChange?.(event.target.value, event)}
                placeholder={placeholder}
                aria-label={label}
                className={inputClasses({ className: 'h-[42px] px-10 text-sm' })}
            />
            {value && (
                <button
                    type="button"
                    onClick={(event) => onChange?.('', event)}
                    className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-lg text-gray-400 transition-colors hover:text-gray-600 focus-visible:-outline-offset-2"
                    aria-label="Clear search"
                >
                    <XMarkIcon className="size-4" strokeWidth={2} />
                </button>
            )}
        </div>
    );
}
