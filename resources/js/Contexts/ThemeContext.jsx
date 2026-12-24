import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useMediaQuery } from '@/Hooks/useMediaQuery';
import { readStorage, writeStorage } from '@/Utils/storage';

const ThemeContext = createContext(null);

/**
 * The full color scales are defined in resources/css/app.css. The colors below
 * are only used for the preview on the settings page.
 */
export const THEMES = {
    orange: { name: 'Orange', preview: ['#fdba74', '#f97316', '#c2410c'] },
    blue: { name: 'Blue', preview: ['#93c5fd', '#3b82f6', '#1d4ed8'] },
    emerald: { name: 'Emerald', preview: ['#6ee7b7', '#10b981', '#047857'] },
    purple: { name: 'Purple', preview: ['#d8b4fe', '#a855f7', '#7c3aed'] },
    slate: { name: 'Slate', preview: ['#cbd5e1', '#64748b', '#334155'] },
};

export const APPEARANCES = ['light', 'dark', 'system'];

const DEFAULT_THEME = 'orange';
const DEFAULT_APPEARANCE = 'light';

function initialTheme() {
    const theme = readStorage('appTheme');

    return Object.hasOwn(THEMES, theme) ? theme : DEFAULT_THEME;
}

function initialAppearance() {
    const appearance = readStorage('appearance');

    return APPEARANCES.includes(appearance) ? appearance : DEFAULT_APPEARANCE;
}

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(initialTheme);
    const [appearance, setAppearance] = useState(initialAppearance);
    const systemPrefersDark = useMediaQuery('(prefers-color-scheme: dark)');
    const darkMode = appearance === 'dark' || (appearance === 'system' && systemPrefersDark);

    // Keep this in sync with the inline script in resources/views/app.blade.php.
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        writeStorage('appTheme', theme);
    }, [theme]);

    useEffect(() => {
        writeStorage('appearance', appearance);
    }, [appearance]);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', darkMode);
        document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
    }, [darkMode]);

    const toggleDarkMode = useCallback(() => setAppearance(darkMode ? 'light' : 'dark'), [darkMode]);

    const value = useMemo(
        () => ({ theme, setTheme, themes: THEMES, appearance, setAppearance, darkMode, toggleDarkMode }),
        [theme, appearance, darkMode, toggleDarkMode],
    );

    return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function useTheme() {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }

    return context;
}
