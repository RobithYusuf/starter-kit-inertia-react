import { createContext, useContext, useId, useState } from 'react';

const TabContext = createContext(null);

const SIZES = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
};

const VARIANTS = {
    default: {
        list: 'border-b border-gray-200',
        tab: '-mb-px border-b-2',
        active: 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400',
        inactive: 'border-transparent text-gray-600 hover:text-gray-900',
    },
    underline: {
        list: '',
        tab: 'border-b-2',
        active: 'border-primary-600 text-primary-600 dark:border-primary-400 dark:text-primary-400',
        inactive: 'border-transparent text-gray-600 hover:text-gray-900',
    },
    pills: {
        list: 'w-fit rounded-lg bg-gray-100 p-1',
        tab: 'rounded-md',
        active: 'bg-surface text-gray-900 shadow-sm',
        inactive: 'text-gray-600 hover:text-gray-900',
    },
};

/**
 * Tab navigation. Use "value" with "onChange" to control the active tab, or
 * "defaultValue" to let the component manage it.
 *
 * @param {'default'|'pills'|'underline'} variant
 */
export default function Tabs({
    children,
    defaultValue,
    value,
    onChange,
    variant = 'default',
    size = 'md',
    className = '',
}) {
    const [internalValue, setInternalValue] = useState(defaultValue);
    const id = useId();

    const select = (newValue) => {
        setInternalValue(newValue);
        onChange?.(newValue);
    };

    return (
        <TabContext
            value={{ id, value: value ?? internalValue, select, styles: VARIANTS[variant] ?? VARIANTS.default, size }}
        >
            <div className={className}>{children}</div>
        </TabContext>
    );
}

export function TabList({ children, className = '' }) {
    const { styles } = useContext(TabContext);

    const handleKeyDown = (event) => {
        const tabs = [...event.currentTarget.querySelectorAll('[role="tab"]:not(:disabled)')];
        const index = tabs.indexOf(document.activeElement);
        const nextIndex = {
            ArrowRight: (index + 1) % tabs.length,
            ArrowLeft: (index - 1 + tabs.length) % tabs.length,
            Home: 0,
            End: tabs.length - 1,
        }[event.key];

        if (nextIndex !== undefined) {
            event.preventDefault();
            tabs[nextIndex].focus();
            tabs[nextIndex].click();
        }
    };

    return (
        <div className="overflow-x-auto overflow-y-hidden">
            <div role="tablist" onKeyDown={handleKeyDown} className={`flex gap-1 ${styles.list} ${className}`}>
                {children}
            </div>
        </div>
    );
}

export function TabTrigger({ value, children, disabled = false, className = '' }) {
    const context = useContext(TabContext);
    const { styles } = context;
    const isActive = context.value === value;

    return (
        <button
            type="button"
            role="tab"
            id={`${context.id}-tab-${value}`}
            aria-controls={`${context.id}-panel-${value}`}
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            disabled={disabled}
            onClick={() => context.select(value)}
            className={`inline-flex items-center gap-2 font-medium whitespace-nowrap transition-colors focus-visible:-outline-offset-2 disabled:opacity-50 ${SIZES[context.size] ?? SIZES.md} ${styles.tab} ${isActive ? styles.active : styles.inactive} ${className}`}
        >
            {children}
        </button>
    );
}

export function TabContent({ children, className = '' }) {
    return <div className={`mt-4 ${className}`}>{children}</div>;
}

export function TabPanel({ value, children, className = '' }) {
    const context = useContext(TabContext);

    if (context.value !== value) return null;

    return (
        <div
            role="tabpanel"
            id={`${context.id}-panel-${value}`}
            aria-labelledby={`${context.id}-tab-${value}`}
            className={`animate-fade-in ${className}`}
        >
            {children}
        </div>
    );
}
