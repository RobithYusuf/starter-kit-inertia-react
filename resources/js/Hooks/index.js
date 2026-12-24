import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react';
import { readStorage, writeStorage } from '@/Utils/storage';

export { useAlert } from '@/Contexts/AlertContext';
export { useTheme } from '@/Contexts/ThemeContext';
export { useAnchoredPosition } from './useAnchoredPosition';
export { useDismiss } from './useDismiss';
export { useFilters } from './useFilters';
export { useIsMobile, useMediaQuery } from './useMediaQuery';
export { usePermission } from './usePermission';

/**
 * Delay updates of a value, e.g. to search only after the user stops typing.
 */
export function useDebounce(value, delay = 300) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay);

        return () => clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
}

/**
 * Like useState, but the value is remembered in localStorage (as JSON).
 */
export function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            return JSON.parse(readStorage(key)) ?? initialValue;
        } catch {
            return initialValue;
        }
    });

    const setValue = useCallback(
        (value) => {
            setStoredValue((current) => {
                const newValue = value instanceof Function ? value(current) : value;
                writeStorage(key, JSON.stringify(newValue));

                return newValue;
            });
        },
        [key],
    );

    return [storedValue, setValue];
}

/**
 * Detect clicks outside of an element. Attach the returned ref to the element.
 */
export function useClickOutside(callback) {
    const ref = useRef(null);

    const handlePointerDown = useEffectEvent((event) => {
        if (ref.current && !ref.current.contains(event.target)) {
            callback(event);
        }
    });

    useEffect(() => {
        const listener = (event) => handlePointerDown(event);
        document.addEventListener('pointerdown', listener);

        return () => document.removeEventListener('pointerdown', listener);
    }, []);

    return ref;
}

/**
 * Copy text to the clipboard. "copied" stays true for a moment afterwards.
 */
export function useCopyToClipboard(resetDelay = 2000) {
    const [copied, setCopied] = useState(false);
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = useCallback(
        async (text) => {
            try {
                await navigator.clipboard.writeText(text);
            } catch {
                // Not allowed, or not a secure (https) context.
                return false;
            }

            setCopied(true);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopied(false), resetDelay);

            return true;
        },
        [resetDelay],
    );

    return { copy, copied };
}

/**
 * Boolean state with helpers.
 */
export function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);

    const toggle = useCallback(() => setValue((current) => !current), []);
    const setTrue = useCallback(() => setValue(true), []);
    const setFalse = useCallback(() => setValue(false), []);

    return [value, { toggle, setTrue, setFalse, setValue }];
}
