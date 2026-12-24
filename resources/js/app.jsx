import { createInertiaApp } from '@inertiajs/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AuthLayout from '@/Components/Layouts/AuthLayout';
import DashboardLayout from '@/Components/Layouts/DashboardLayout';
import AlertContainer from '@/Components/UI/AlertContainer';
import { AlertProvider } from '@/Contexts/AlertContext';
import { ThemeProvider } from '@/Contexts/ThemeContext';

// Every page becomes its own chunk, so visitors only download what they open.
const pages = import.meta.glob('./Pages/**/*.jsx');

createInertiaApp({
    title: (title) => [title, document.documentElement.dataset.appName].filter(Boolean).join(' - '),

    resolve: async (name) => {
        const page = pages[`./Pages/${name}.jsx`];

        if (!page) {
            throw new Error(`Page not found: ./Pages/${name}.jsx`);
        }

        return (await page()).default;
    },

    // Layouts persist between visits. A page can override this with "Page.layout".
    layout: (name) => {
        if (name.startsWith('Auth/')) return AuthLayout;
        if (name.startsWith('Dashboard/')) return DashboardLayout;

        return null;
    },

    setup({ el, App, props }) {
        createRoot(el).render(
            <StrictMode>
                <ThemeProvider>
                    <AlertProvider>
                        <App {...props} />
                        <AlertContainer />
                    </AlertProvider>
                </ThemeProvider>
            </StrictMode>,
        );
    },

    progress: {
        color: 'var(--theme-primary-600)',
    },
});
