# 🚀 Laravel Inertia React Starter Kit

Starter kit for building web applications with **Laravel 13**, **Inertia.js 3**, and **React 19**. It includes authentication with two-factor support, roles and permissions, user management, and a library of 40+ accessible components.

<p align="center">
  <img src="https://img.shields.io/badge/Laravel-13.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel 13">
  <img src="https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/Inertia.js-3.x-6B46C1?style=for-the-badge&logo=inertia&logoColor=white" alt="Inertia 3">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Spatie_Permission-8.x-2196F3?style=for-the-badge" alt="Spatie Permission 8">
</p>

## 📋 Table of Contents

- [Features](#-features)
- [Requirements](#-requirements)
- [Installation](#-installation)
- [Configuration](#%EF%B8%8F-configuration)
- [Roles & Permissions](#-roles--permissions)
- [Project Structure](#-project-structure)
- [Components](#-components)
- [Customization](#-customization)
- [Quality Checks](#-quality-checks)
- [Deployment](#-deployment)

## ✨ Features

### 🔐 Authentication & Authorization
- Login, registration, password reset, and email verification ([Laravel Fortify](https://laravel.com/docs/fortify))
- Two-factor authentication with an authenticator app and recovery codes
- Roles and permissions ([Spatie Permission](https://spatie.be/docs/laravel-permission)), enforced on the server and defined in one file
- Permission matrix to manage the permissions of every role
- Registration and mandatory email verification can be switched in `.env`

### 👥 User & Session Management
- Create, edit, deactivate, and delete users
- Search, filters, sorting, and pagination that are kept in the URL
- Profile page to change the name, email address, and password
- Overview of active sessions, with the option to log out other devices

### 🎨 Interface
- 5 color themes: Orange (default), Blue, Emerald, Purple, and Slate
- Light, dark, and system appearance
- Toast notifications in 6 positions
- Responsive, and usable with a keyboard and screen reader

### 🛠️ Developer Experience
- Pages are split into chunks and layouts persist between visits
- ESLint, Prettier, Pint, and Larastan
- PHPUnit and Vitest tests

## 📦 Requirements

- **PHP** >= 8.4
- **Composer** >= 2.7
- **Node.js** 20.19+, 22.13+, or 24+
- **SQLite** (default), MySQL >= 8.0, or PostgreSQL >= 15

## 🔧 Installation

### Quick start

```bash
git clone https://github.com/your-username/starter-kit-inertia-react.git my-app
cd my-app

composer setup
composer dev
```

`composer setup` installs the dependencies, creates the `.env` file and an SQLite database, and runs the migrations and seeders. `composer dev` starts the web server, queue worker, log viewer, and Vite. The application is available at `http://localhost:8000`.

### Step by step

Use these steps to choose another database before the tables are created.

```bash
# 1. Install the dependencies
composer install
npm install

# 2. Create the environment file
cp .env.example .env
php artisan key:generate

# 3. Configure the database in .env (see below), then create the tables
php artisan migrate --seed

# 4. Start the web server and Vite in two terminals
php artisan serve
npm run dev
```

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

### Demo accounts

The seeder creates these accounts and 50 random members. It skips them on production, and when the database already has users.

| Role | Email | Password |
|------|-------|----------|
| Super Admin | superadmin@example.com | password |
| Admin | admin@example.com | password |
| Member | member@example.com | password |

## ⚙️ Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `APP_LOCALE` | `en` | Language of the page, also used to format dates and numbers |
| `AUTH_REGISTRATION_ENABLED` | `true` | Allow visitors to create an account |
| `AUTH_REQUIRE_VERIFIED_EMAIL` | `false` | Block users until they verify their email address |
| `TRUSTED_PROXIES` | | IP addresses of your load balancer or reverse proxy, comma separated |
| `SESSION_SECURE_COOKIE` | | Set to `true` on production to send cookies over HTTPS only |

Two-factor authentication can be disabled in the `features` list of `config/fortify.php`.

### Email

Emails are written to `storage/logs/laravel.log` by default. Configure a mailer to send them:

```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.example.com
MAIL_PORT=587
MAIL_USERNAME=your-username
MAIL_PASSWORD=your-password
MAIL_FROM_ADDRESS=noreply@example.com
```

## 🔑 Roles & Permissions

| Role | Access | Dashboard |
|------|--------|-----------|
| `super-admin` | Everything | `/admin/dashboard` |
| `admin` | Users, own account, and components | `/admin/dashboard` |
| `member` | Own account | `/dashboard` |

`config/access.php` is the single source of truth:

```php
'permissions' => [
    // ...
    'report.view',
    'report.export',
],

'roles' => [
    // ...
    'editor' => ['dashboard.member', 'profile.view', 'profile.edit', 'report.view'],
],
```

Apply your changes with the seeder. It only adds what is new, so changes made in the admin panel are kept:

```bash
php artisan db:seed --class=RolePermissionSeeder
```

Rules that are always enforced:

- Nobody can grant a role or permission with more access than they have.
- Only super admins can manage other super admins, and create or delete permissions.
- The default roles and permissions cannot be deleted from the admin panel.
- Users cannot delete or deactivate themselves, or change their own role.

### Check permissions

Always protect the route. Hiding a button does not protect the action behind it.

```php
// routes/web.php
Route::get('/reports', ReportController::class)->middleware('can:report.view')->name('reports');
```

```jsx
import { Button } from '@/Components/UI';
import { usePermission } from '@/Hooks';

export default function Reports() {
    const { can } = usePermission();

    return can('report.export') && <Button href={route('reports.export')}>Export</Button>;
}
```

## 📁 Project Structure

```
├── app/
│   ├── Actions/Fortify/         # Registration and password actions
│   ├── Console/Commands/        # user:create-super-admin
│   ├── Http/                    # Controllers, middleware, requests, responses
│   ├── Models/
│   ├── Policies/                # Who may manage which users and roles
│   └── Support/
├── config/access.php            # Roles, permissions, and access options
├── database/                    # Migrations, factories, and seeders
├── resources/
│   ├── css/app.css              # Tailwind CSS, color themes, and dark mode
│   └── js/
│       ├── Components/
│       │   ├── Dashboard/       # Sidebar, page header, user and role forms
│       │   ├── Gallery/         # Examples on the components page
│       │   ├── Layouts/         # AuthLayout and DashboardLayout
│       │   ├── Profile/
│       │   ├── Shared/
│       │   └── UI/              # Component library
│       ├── config/navigation.js # Items of the sidebar
│       ├── Contexts/            # Theme and alerts
│       ├── Hooks/
│       ├── Pages/
│       ├── Utils/
│       └── app.jsx              # Entry point
├── routes/web.php
└── tests/                       # PHPUnit, and Vitest in tests/js
```

## 🧩 Components

Log in as an admin and open `/admin/components` to try every component. Import them from `@/Components/UI`.

| Group | Components |
|-------|------------|
| Core | `Button`, `Callout`, `Card`, `CardHeader`, `Modal`, `ConfirmModal` |
| Forms | `TextInput`, `PasswordInput`, `Textarea`, `Select`, `MultiSelect`, `Checkbox`, `RadioOption`, `DatePicker`, `FileUpload`, `TagInput`, `Toggle` |
| Data display | `Table`, `Avatar`, `Badge`, `StatCard`, `Pagination`, `EmptyState` |
| Feedback | `Spinner`, `Skeleton`, `Progress`, `AlertContainer`, `Tooltip` |
| Navigation | `Tabs`, `Accordion`, `Dropdown`, `Breadcrumb` |

## 🎨 Customization

### Add a page

1. Add a route with a permission to `routes/web.php`:

   ```php
   Route::inertia('/reports', 'Dashboard/Reports')->middleware('can:report.view')->name('reports');
   ```

2. Create `resources/js/Pages/Dashboard/Reports.jsx`. Pages in `Dashboard/` and `Auth/` get their layout automatically:

   ```jsx
   import { Head } from '@inertiajs/react';
   import PageHeader from '@/Components/Dashboard/PageHeader';

   export default function Reports() {
       return (
           <>
               <Head title="Reports" />
               <PageHeader title="Reports" description="Everything that happened." />
           </>
       );
   }
   ```

3. Add the page to the sidebar in `resources/js/config/navigation.js`:

   ```js
   { label: 'Reports', route: 'reports', icon: ChartBarIcon, permission: 'report.view' },
   ```

### Show a notification

Flash a message on the server, or use the hook in React:

```php
return to_route('reports')->with('success', 'Report created.'); // or error, warning, info
```

```jsx
const { success } = useAlert();

success('Copied!');
```

### Add a color theme

1. Add the colors to `resources/css/app.css`:

   ```css
   [data-theme='indigo'] {
       --theme-primary-50: #eef2ff;
       /* ... 100 to 800 */
       --theme-primary-900: #312e81;
   }
   ```

2. Add the theme to `THEMES` in `resources/js/Contexts/ThemeContext.jsx`:

   ```js
   indigo: { name: 'Indigo', preview: ['#a5b4fc', '#6366f1', '#4338ca'] },
   ```

Use the `primary-*` classes for the theme color and `bg-surface` for cards, so your pages work with every theme and in dark mode.

## ✅ Quality Checks

| Command | Description |
|---------|-------------|
| `composer test` | Run the PHP tests |
| `composer lint` | Check the PHP code style (Pint) and types (Larastan) |
| `composer format` | Fix the PHP code style |
| `npm test` | Run the JavaScript tests |
| `npm run lint` | Check the JavaScript code (ESLint) |
| `npm run format` | Format the JavaScript and CSS code (Prettier) |

## 🚢 Deployment

```bash
composer install --no-dev --optimize-autoloader
npm ci
npm run build

php artisan migrate --force
php artisan db:seed --force   # roles and permissions only
php artisan optimize
```

Set `APP_ENV=production`, `APP_DEBUG=false`, and `SESSION_SECURE_COOKIE=true` in `.env`, then create the first account:

```bash
php artisan user:create-super-admin
```

## 📚 Resources

- [Laravel](https://laravel.com/docs)
- [Inertia.js](https://inertiajs.com)
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add an amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a pull request

## 📝 License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).

## 👨‍💻 Author

Created with ❤️ for the Laravel & React community
