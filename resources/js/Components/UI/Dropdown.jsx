import { Link } from '@inertiajs/react';
import { cloneElement, createContext, isValidElement, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useAnchoredPosition } from '@/Hooks/useAnchoredPosition';
import { useDismiss } from '@/Hooks/useDismiss';
import { getDropdownContainer } from '@/Utils/portal';

const DropdownContext = createContext(null);

/**
 * Menu that opens below a trigger.
 *
 * <Dropdown>
 *     <DropdownTrigger><Button>Options</Button></DropdownTrigger>
 *     <DropdownMenu>
 *         <DropdownItem onClick={...}>Edit</DropdownItem>
 *         <DropdownItem href="/profile">Profile</DropdownItem>
 *     </DropdownMenu>
 * </Dropdown>
 */
export default function Dropdown({ children, className = '' }) {
    const [isOpen, setIsOpen] = useState(false);
    const triggerRef = useRef(null);
    const menuRef = useRef(null);

    const close = () => setIsOpen(false);

    useDismiss(isOpen, [triggerRef, menuRef], close);

    return (
        <DropdownContext value={{ isOpen, toggle: () => setIsOpen(!isOpen), close, triggerRef, menuRef }}>
            <div className={`inline-block ${className}`}>{children}</div>
        </DropdownContext>
    );
}

/**
 * The child must be a single button, so it can also be used with the keyboard.
 */
export function DropdownTrigger({ children, className = '' }) {
    const { isOpen, toggle, triggerRef } = useContext(DropdownContext);

    return (
        <div ref={triggerRef} onClick={toggle} className={className}>
            {isValidElement(children)
                ? cloneElement(children, { 'aria-haspopup': 'menu', 'aria-expanded': isOpen })
                : children}
        </div>
    );
}

/**
 * @param {'left'|'center'|'right'} align - Edge of the trigger to align with
 * @param {string} width - "auto", "trigger", or a CSS width such as "240px"
 */
export function DropdownMenu({ children, align = 'left', width = 'auto', className = '' }) {
    const { isOpen } = useContext(DropdownContext);

    if (!isOpen) return null;

    return createPortal(
        <MenuPanel align={align} width={width} className={className}>
            {children}
        </MenuPanel>,
        getDropdownContainer(),
    );
}

function MenuPanel({ children, align, width, className }) {
    const { close, triggerRef, menuRef } = useContext(DropdownContext);

    useAnchoredPosition({
        isOpen: true,
        anchorRef: triggerRef,
        floatingRef: menuRef,
        align: { left: 'start', center: 'center', right: 'end' }[align],
        matchWidth: width === 'trigger',
    });

    // Move the focus into the menu, and back to the trigger when it closes.
    useEffect(() => {
        const trigger = triggerRef.current;
        const menu = menuRef.current;

        menu.focus({ preventScroll: true });

        return () => {
            if (menu.contains(document.activeElement) || document.activeElement === document.body) {
                trigger?.querySelector('button, a')?.focus({ preventScroll: true });
            }
        };
    }, [triggerRef, menuRef]);

    const handleKeyDown = (event) => {
        if (event.key === 'Tab') {
            close();
            return;
        }

        const items = [...menuRef.current.querySelectorAll('[role="menuitem"]:not(:disabled)')];
        const index = items.indexOf(document.activeElement);
        const nextIndex = {
            ArrowDown: (index + 1) % items.length,
            ArrowUp: index <= 0 ? items.length - 1 : index - 1,
            Home: 0,
            End: items.length - 1,
        }[event.key];

        if (nextIndex !== undefined) {
            event.preventDefault();
            items[nextIndex]?.focus();
        }
    };

    return (
        <div
            ref={menuRef}
            role="menu"
            tabIndex={-1}
            onKeyDown={handleKeyDown}
            style={{ minWidth: width === 'auto' || width === 'trigger' ? undefined : width }}
            className={`fixed min-w-45 animate-fade-in overflow-hidden rounded-lg border border-gray-200 bg-surface py-1 shadow-lg focus:outline-none ${className}`}
        >
            {children}
        </div>
    );
}

/**
 * @param {string} href - Renders an Inertia link, other props are passed on (e.g. method="post" as="button")
 */
export function DropdownItem({
    children,
    href,
    onClick,
    icon,
    disabled = false,
    danger = false,
    className = '',
    ...props
}) {
    const { close } = useContext(DropdownContext);
    const color = danger
        ? 'text-red-600 hover:bg-red-50 focus:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 dark:focus:bg-red-500/10'
        : 'text-gray-700 hover:bg-gray-100 focus:bg-gray-100';

    const itemProps = {
        ...props,
        role: 'menuitem',
        className: `flex w-full items-center gap-3 px-4 py-2 text-left text-sm transition-colors focus:outline-none disabled:opacity-50 ${color} ${className}`,
        onClick: (event) => {
            onClick?.(event);
            close();
        },
    };

    const content = (
        <>
            {icon && <span className={`*:size-5 ${danger ? '' : 'text-gray-400'}`}>{icon}</span>}
            {children}
        </>
    );

    return href && !disabled ? (
        <Link href={href} {...itemProps}>
            {content}
        </Link>
    ) : (
        <button type="button" disabled={disabled} {...itemProps}>
            {content}
        </button>
    );
}

export function DropdownDivider() {
    return <hr className="my-1 border-gray-200" />;
}

export function DropdownLabel({ children, className = '' }) {
    return (
        <div className={`px-4 py-2 text-xs font-semibold tracking-wider text-gray-500 uppercase ${className}`}>
            {children}
        </div>
    );
}
