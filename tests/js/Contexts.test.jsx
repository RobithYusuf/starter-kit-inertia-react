import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AlertContainer from '@/Components/UI/AlertContainer';
import { AlertProvider } from '@/Contexts/AlertContext';
import { ThemeProvider } from '@/Contexts/ThemeContext';
import { useAlert, useTheme } from '@/Hooks';

describe('ThemeContext', () => {
    function Example() {
        const { theme, setTheme, darkMode, toggleDarkMode } = useTheme();

        return (
            <>
                <p>{`${theme} ${darkMode ? 'dark' : 'light'}`}</p>
                <button onClick={() => setTheme('blue')}>Blue</button>
                <button onClick={toggleDarkMode}>Toggle</button>
            </>
        );
    }

    it('applies and remembers the preferences', async () => {
        const user = userEvent.setup();
        render(<Example />, { wrapper: ThemeProvider });
        expect(screen.getByText('orange light')).toBeTruthy();

        await user.click(screen.getByText('Blue'));
        await user.click(screen.getByText('Toggle'));

        expect(screen.getByText('blue dark')).toBeTruthy();
        expect(document.documentElement.dataset.theme).toBe('blue');
        expect(document.documentElement.classList.contains('dark')).toBe(true);
        expect(window.localStorage.getItem('appTheme')).toBe('blue');
        expect(window.localStorage.getItem('appearance')).toBe('dark');
    });

    it('ignores preferences that do not exist', () => {
        window.localStorage.setItem('appTheme', 'constructor');
        window.localStorage.setItem('appearance', 'unknown');

        render(<Example />, { wrapper: ThemeProvider });

        expect(screen.getByText('orange light')).toBeTruthy();
    });
});

describe('AlertContext', () => {
    let alert;

    function Example() {
        alert = useAlert();

        return <AlertContainer />;
    }

    beforeEach(() => {
        vi.useFakeTimers();
        render(<Example />, { wrapper: AlertProvider });
    });
    afterEach(() => vi.useRealTimers());

    const wait = (milliseconds) => act(() => vi.advanceTimersByTimeAsync(milliseconds));

    it('respects the duration', async () => {
        act(() => {
            alert.info('Short', 1000);
            alert.error('Stays', 0);
        });

        await wait(900);
        expect(screen.getByText('Short')).toBeTruthy();

        await wait(100);
        await wait(300);
        expect(screen.queryByText('Short')).toBeNull();

        await wait(60000);
        expect(screen.getByText('Stays')).toBeTruthy();
    });

    it('does not repeat the same message', () => {
        act(() => {
            alert.success('Saved');
            alert.success('Saved');
        });

        expect(screen.getAllByText('Saved')).toHaveLength(1);
    });

    it('shows the messages of the server', () => {
        act(() => {
            document.dispatchEvent(new CustomEvent('inertia:flash', { detail: { flash: { success: 'From server' } } }));
        });

        expect(screen.getByText('From server')).toBeTruthy();
    });
});
