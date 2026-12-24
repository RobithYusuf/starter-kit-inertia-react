import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
    globalIgnores(['public', 'vendor', 'storage', 'bootstrap/cache']),
    js.configs.recommended,
    {
        files: ['resources/js/**/*.{js,jsx}', 'tests/js/**/*.{js,jsx}'],
        extends: [reactHooks.configs.flat['recommended-latest']],
        languageOptions: {
            parserOptions: { ecmaFeatures: { jsx: true } },
            globals: {
                ...globals.browser,
                // Provided by the @routes directive (Ziggy).
                route: 'readonly',
            },
        },
        rules: {
            'no-unused-vars': ['error', { ignoreRestSiblings: true }],
        },
    },
    {
        files: ['resources/js/**/*.jsx'],
        ignores: ['resources/js/app.jsx', 'resources/js/Contexts/**'],
        extends: [reactRefresh.configs.vite],
    },
    {
        files: ['*.config.js', 'tests/js/**'],
        languageOptions: { globals: globals.node },
    },
]);
