# Agent Guide for React Starter Kit

This document provides guidance for AI agents working with this Laravel + Inertia.js + React codebase.

## Project Overview

This is a **Laravel 13 + Inertia.js 3 + React 19** starter kit with:
- Authentication with Laravel Fortify (login, register, password reset, email verification, two-factor)
- Role-based authorization using Spatie Permission, enforced on the server
- Admin panel with user, role, and permission management
- Component library with 40+ reusable components

The frontend is plain JavaScript (JSX), without TypeScript.

## Tech Stack

- **Backend**: Laravel 13, PHP 8.4+
- **Frontend**: React 19, Inertia.js 3
- **Styling**: Tailwind CSS 4
- **Build Tool**: Vite 8
- **Authorization**: Spatie Laravel Permission 8
- **Routes in JavaScript**: Ziggy, with the global `route()` helper
- **Icons**: `@heroicons/react`

## Project Structure

```
├── app/
│   ├── Actions/Fortify/        # Registration and password actions
│   ├── Http/                   # Controllers, middleware, requests, responses
│   ├── Models/                 # Eloquent models
│   └── Policies/               # Who may manage which users and roles
├── config/access.php           # Single source of truth for roles and permissions
├── resources/
│   ├── js/
│   │   ├── Components/         # React components
│   │   │   ├── Dashboard/      # Sidebar, page header, user and role forms
│   │   │   ├── Gallery/        # Examples on the components page
│   │   │   ├── Layouts/        # AuthLayout and DashboardLayout
│   │   │   ├── Profile/        # Profile, password, and two-factor forms
│   │   │   ├── Shared/         # Shared components
│   │   │   └── UI/             # UI component library
│   │   │       └── Form/       # Form components
│   │   ├── config/navigation.js # Items of the sidebar
│   │   ├── Contexts/           # React context providers
│   │   ├── Hooks/              # Custom React hooks
│   │   ├── Pages/              # Inertia pages
│   │   │   ├── Auth/           # Authentication pages
│   │   │   └── Dashboard/      # Dashboard pages
│   │   ├── Utils/              # Utility functions
│   │   └── app.jsx             # Entry point
│   └── css/
│       └── app.css             # Tailwind CSS with themes and dark mode
├── routes/
│   └── web.php                 # Application routes
└── tests/                      # PHPUnit, and Vitest in tests/js
```

## Component Conventions

### Creating New Components

1. **File Location**: Place in `resources/js/Components/UI/` or appropriate subdirectory
2. **File Naming**: Use PascalCase (e.g., `MyComponent.jsx`)
3. **Export**: Use default export for main component

```jsx
// Good component structure
export default function MyComponent({ prop1, prop2, className = '' }) {
    return (
        <div className={`base-classes ${className}`}>
            {/* Component content */}
        </div>
    );
}
```

### Using Theme Colors

Use Tailwind's primary color classes which are theme-aware:

```jsx
// ✅ Correct - uses theme colors
<div className="bg-primary-600 text-primary-100">
<button className="hover:bg-primary-700">

// ❌ Avoid - hardcoded colors
<div className="bg-orange-600">
```

Available themes: `orange`, `blue`, `emerald`, `purple`, `slate`

### Dark Mode

The gray scale is inverted in dark mode (see `app.css`), so `text-gray-900` and `border-gray-200` work in both modes. Use `bg-surface` instead of `bg-white` for cards, inputs, and menus. Only add `dark:` classes for other colors.

### State Management

- **Global State**: Use React Context (`AlertContext`, `ThemeContext`)
- **Page State**: Use `useState` / `useReducer`
- **Form State**: Use Inertia's `useForm` hook
- **List Filters**: Use the `useFilters` hook, it keeps filters in the URL

### Notifications

Flash messages of the server are shown automatically:

```php
return to_route('admin.users.index')->with('success', __('User created successfully.'));
```

Only use `useAlert()` for messages that do not come from the server:

```jsx
import { useAlert } from '@/Hooks';

const { success, error, warning, info } = useAlert();

success('Copied!');
```

## Available Components

### UI Components
- `Button` - Primary action button with variants
- `Callout` - Message inside a page
- `Card`, `CardHeader` - Container with shadow
- `Modal` - Dialog overlay
- `ConfirmModal` - Confirmation dialog
- `Spinner` - Loading indicator
- `Skeleton` - Loading placeholder
- `Progress` - Progress bar
- `Badge` - Label/tag
- `Avatar` - User avatar with initials fallback
- `Table`, `Th`, `Td` - Table with sortable headers
- `Tabs` - Tab navigation
- `Accordion` - Collapsible sections
- `Toggle` - Switch toggle
- `Tooltip` - Hover tooltip
- `Dropdown` - Dropdown menu
- `EmptyState` - Empty content placeholder
- `StatCard` - Statistics card
- `Pagination` - Page navigation
- `Breadcrumb` - Navigation breadcrumbs

### Form Components
- `TextInput` - Text input with label/error
- `PasswordInput` - Password with visibility toggle
- `Textarea` - Multi-line input
- `Select` - Custom select dropdown
- `Checkbox` - Custom checkbox
- `RadioOption` - Radio buttons
- `DatePicker` - Calendar picker
- `FileUpload` - Drag & drop upload
- `MultiSelect` - Multi-value select
- `TagInput` - Tag/chip input
- `Field` - Label, hint, and error around a custom input

Form components call `onChange` with an event (`TextInput`, `PasswordInput`, `Textarea`) or directly with the new value (all others).

## Custom Hooks

Located in `resources/js/Hooks/index.js`:

- `useAlert()` - Show toast notifications
- `useTheme()` - Access/change theme and dark mode
- `usePermission()` - Check user permissions
- `useFilters()` - Filters of a list in the URL
- `useDebounce()` - Debounce values
- `useLocalStorage()` - Persist to localStorage
- `useClickOutside()` - Detect outside clicks
- `useMediaQuery()` - Check media queries
- `useIsMobile()` - Check mobile viewport
- `useCopyToClipboard()` - Copy to clipboard
- `useToggle()` - Boolean toggle

## Utility Functions

Located in `resources/js/Utils/`:

### Formatters (`formatters.js`)
- `formatDate()` - Format date to locale string
- `formatDateTime()` - Format with time
- `formatRelativeTime()` - "2 hours ago"
- `formatCurrency()` - Currency formatting
- `formatNumber()` - Number with separators
- `formatFileSize()` - Bytes to KB/MB/GB
- `truncateText()` - Text with ellipsis
- `getInitials()` - Name to initials

### Portal (`portal.js`)
- `getModalContainer()` - Get/create modal portal
- `getTooltipContainer()` - Get/create tooltip portal
- `getDropdownContainer()` - Get/create dropdown portal

## Authorization Patterns

### In Components

```jsx
import { usePermission } from '@/Hooks';

function MyComponent() {
    const { can, hasRole, isAdmin } = usePermission();
    
    return (
        <>
            {can('user.create') && <Button>Create User</Button>}
            {isAdmin() && <AdminPanel />}
        </>
    );
}
```

This only controls what is visible. Every rule must also be enforced on the server.

### On the Server

```php
Route::get('/reports', ReportController::class)->middleware('can:report.view')->name('reports');
Route::put('/{user}', 'update')->can('update', 'user'); // app/Policies/UserPolicy.php
```

### Adding a Permission or Role

1. Add it to `config/access.php`
2. Run `php artisan db:seed --class=RolePermissionSeeder`

## Common Tasks

### Adding a New Page

1. Create controller: `php artisan make:controller MyController` (or use `Route::inertia()` for a page without data)
2. Add route with a permission in `routes/web.php`
3. Create page component in `resources/js/Pages/`. Pages in `Dashboard/` and `Auth/` get their layout automatically (see `app.jsx`), so do not wrap them in a layout
4. Add the page to the sidebar in `resources/js/config/navigation.js`
5. Add a test in `tests/Feature/`

### Adding a New Form

```jsx
import { useForm } from '@inertiajs/react';
import { TextInput, Button } from '@/Components/UI';

export default function CreatePage() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
    });
    
    const submit = (e) => {
        e.preventDefault();
        post(route('items.store'));
    };
    
    return (
        <form onSubmit={submit}>
            <TextInput
                label="Name"
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
                error={errors.name}
            />
            <Button type="submit" loading={processing}>
                Save
            </Button>
        </form>
    );
}
```

### Checking Your Work

```bash
composer lint        # Pint and Larastan
composer test        # PHPUnit
npm run lint         # ESLint
npm run format       # Prettier
npm test             # Vitest
```

## LARANGAN (JANGAN DILAKUKAN)

### Build & Environment

- **JANGAN** jalankan `npm run build` - Project dalam mode development, gunakan `npm run dev` untuk HMR
- **JANGAN** jalankan `composer install --no-dev` - Dependencies dev diperlukan
- **JANGAN** modifikasi file `.env` production settings
- **JANGAN** commit file `node_modules/`, `vendor/`, atau `.env`



## Important Notes

1. **Always use theme colors** instead of hardcoded colors
2. **Use Ziggy's `route()` helper** for generating URLs
3. **Add proper error handling** to forms
4. **Include loading states** for async operations
5. **Follow component structure** conventions
6. **Export new components** from `Components/UI/index.js`
7. **Send only necessary data** to pages, never a complete model
