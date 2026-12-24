<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" data-theme="orange" data-app-name="{{ config('app.name') }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    {{-- Applies the saved theme before the first paint, see ThemeContext.jsx --}}
    <script>
        (function () {
            try {
                var root = document.documentElement;
                var appearance = localStorage.getItem('appearance');
                var isDark = appearance === 'dark'
                    || (appearance === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);

                root.dataset.theme = localStorage.getItem('appTheme') || 'orange';
                root.classList.toggle('dark', isDark);
                root.style.colorScheme = isDark ? 'dark' : 'light';
            } catch (error) {
                // Storage is blocked, the default theme is used.
            }
        })();
    </script>

    <link rel="icon" type="image/svg+xml" href="/favicon.svg">

    <link rel="preconnect" href="https://fonts.bunny.net">
    <link rel="stylesheet" href="https://fonts.bunny.net/css?family=inter:400,500,600,700,800&display=swap">

    @routes
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    <x-inertia::head>
        <title>{{ config('app.name') }}</title>
    </x-inertia::head>
</head>
<body class="bg-gray-50 font-sans text-gray-900 antialiased">
    <x-inertia::app />
</body>
</html>
