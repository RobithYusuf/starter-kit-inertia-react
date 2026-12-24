import { useCallback, useSyncExternalStore } from 'react';

/**
 * Check if a media query matches, e.g. useMediaQuery('(min-width: 1024px)').
 */
export function useMediaQuery(query) {
    const subscribe = useCallback(
        (onChange) => {
            const media = window.matchMedia(query);
            media.addEventListener('change', onChange);

            return () => media.removeEventListener('change', onChange);
        },
        [query],
    );

    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(query).matches,
        () => false,
    );
}

/**
 * Check if the viewport is smaller than Tailwind's "md" breakpoint.
 */
export function useIsMobile() {
    return useMediaQuery('(max-width: 767px)');
}
