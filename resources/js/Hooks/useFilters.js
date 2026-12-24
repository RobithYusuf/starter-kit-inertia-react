import { router } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Keep the filters of a list in the query string, so a filtered list can be
 * bookmarked and shared. Changing a filter goes back to the first page.
 *
 * const { filters, setFilters, isLoading } = useFilters(route('users.index'), props.filters);
 *
 * setFilters({ role: 'admin' });
 * setFilters({ search: 'john' }, 400); // waits until the user stops typing
 */
export function useFilters(url, initialFilters) {
    const [filters, setValues] = useState(initialFilters);
    const [isLoading, setIsLoading] = useState(false);
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    const setFilters = useCallback(
        (changes, delay = 0) => {
            const newFilters = { ...filters, ...changes };
            const query = Object.fromEntries(Object.entries(newFilters).filter(([, value]) => value !== ''));

            setValues(newFilters);
            clearTimeout(timer.current);

            timer.current = setTimeout(
                () =>
                    router.get(url, query, {
                        preserveState: true,
                        preserveScroll: true,
                        replace: true,
                        onStart: () => setIsLoading(true),
                        onFinish: () => setIsLoading(false),
                    }),
                delay,
            );
        },
        [url, filters],
    );

    return { filters, setFilters, isLoading };
}
