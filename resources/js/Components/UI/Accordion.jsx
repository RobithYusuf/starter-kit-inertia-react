import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { createContext, useContext, useId, useState } from 'react';

const AccordionContext = createContext(null);

/**
 * Collapsible sections.
 *
 * @param {'single'|'multiple'} type - How many items can be open at once
 * @param {string|string[]} defaultValue - Value of the item(s) that start open
 */
export default function Accordion({ children, type = 'single', defaultValue = [], className = '' }) {
    const [openItems, setOpenItems] = useState(() => [defaultValue].flat().filter(Boolean));

    const toggleItem = (value) =>
        setOpenItems((current) => {
            if (current.includes(value)) return current.filter((item) => item !== value);

            return type === 'single' ? [value] : [...current, value];
        });

    return (
        <AccordionContext value={{ openItems, toggleItem }}>
            <div className={`divide-y divide-gray-200 overflow-hidden rounded-lg border border-gray-200 ${className}`}>
                {children}
            </div>
        </AccordionContext>
    );
}

export function AccordionItem({ value, title, children, icon, disabled = false, className = '' }) {
    const { openItems, toggleItem } = useContext(AccordionContext);
    const contentId = useId();
    const isOpen = openItems.includes(value);

    return (
        <div className={`${disabled ? 'opacity-50' : ''} ${className}`}>
            <button
                type="button"
                onClick={() => toggleItem(value)}
                disabled={disabled}
                aria-expanded={isOpen}
                aria-controls={contentId}
                className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-gray-50 focus-visible:-outline-offset-2"
            >
                <span className="flex items-center gap-3">
                    {icon && <span className="text-gray-400">{icon}</span>}
                    <span className="font-medium text-gray-900">{title}</span>
                </span>
                <ChevronDownIcon
                    className={`size-5 shrink-0 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>

            <div
                id={contentId}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
                <div className="overflow-hidden">
                    <div className="px-4 pb-4 text-gray-600">{children}</div>
                </div>
            </div>
        </div>
    );
}
