import {
    AcademicCapIcon,
    ArrowRightIcon,
    BoltIcon,
    CodeBracketIcon,
    RocketLaunchIcon,
    ShieldCheckIcon,
    SwatchIcon,
    UsersIcon,
} from '@heroicons/react/24/outline';
import { Head } from '@inertiajs/react';
import Logo from '@/Components/Shared/Logo';
import { Badge, BadgeGroup, Button } from '@/Components/UI';
import { usePermission } from '@/Hooks';

const FEATURES = [
    {
        icon: ShieldCheckIcon,
        title: 'Secure Authentication',
        description:
            'Login, registration, password reset, email verification, and two-factor authentication powered by Laravel Fortify.',
        highlights: ['Two-Factor', 'Password Reset', 'Email Verification', 'Session Management'],
    },
    {
        icon: UsersIcon,
        title: 'User Management',
        description: 'Admin panel to manage users, roles, and permissions. Every rule is enforced on the server.',
        highlights: ['Roles', 'Permissions', 'Search & Filters', 'User Status'],
    },
    {
        icon: SwatchIcon,
        title: 'Modern UI Components',
        description: 'Accessible, responsive components built with Tailwind CSS, with 5 color themes and a dark mode.',
        highlights: ['5 Color Themes', 'Dark Mode', 'Responsive', 'Accessible'],
    },
    {
        icon: BoltIcon,
        title: 'Lightning Fast',
        description: 'The feel of a single-page app without building an API. Every page is loaded on demand.',
        highlights: ['No Page Reloads', 'Code Splitting', 'Hot Reload'],
    },
    {
        icon: CodeBracketIcon,
        title: 'Developer Friendly',
        description: 'A small, well-structured code base with formatting, linting, static analysis, and tests.',
        highlights: ['ESLint', 'Prettier', 'Pint', 'Larastan'],
    },
    {
        icon: AcademicCapIcon,
        title: 'Production Ready',
        description: 'Secure defaults, rate limiting, security headers, and error pages are already taken care of.',
        highlights: ['Rate Limiting', 'Security Headers', 'Error Pages', 'Tested'],
    },
];

const STEPS = [
    { title: 'Install', description: 'Clone the repository and run composer setup.' },
    { title: 'Configure', description: 'Set the name, database, and mail settings in your .env file.' },
    { title: 'Build', description: 'Start the development server with composer dev.' },
];

const TECH_STACK = [
    {
        name: 'Laravel 13',
        color: 'hover:text-red-600',
        viewBox: '0 0 50 52',
        path: 'M49.626 11.564a.809.809 0 0 1 .028.209v10.972a.8.8 0 0 1-.402.694l-9.209 5.302V39.25c0 .286-.152.55-.4.694L20.42 51.01c-.044.025-.092.041-.14.058-.018.006-.035.017-.054.022a.805.805 0 0 1-.41 0c-.022-.006-.042-.018-.063-.026-.044-.016-.09-.03-.132-.054L.402 39.944A.801.801 0 0 1 0 39.25V6.334c0-.072.01-.142.028-.21.006-.023.02-.044.028-.067.015-.042.029-.085.051-.124.015-.026.037-.047.055-.071.023-.032.044-.065.071-.093.023-.023.053-.04.079-.06.029-.024.055-.05.088-.069h.001l9.61-5.533a.802.802 0 0 1 .8 0l9.61 5.533h.002c.032.02.059.045.088.068.026.02.055.038.078.06.028.029.048.062.072.094.017.024.04.045.054.071.023.04.036.082.052.124.008.023.022.044.028.068a.809.809 0 0 1 .028.209v20.559l8.008-4.611v-10.51c0-.07.01-.141.028-.208.007-.024.02-.045.028-.068.016-.042.03-.085.052-.124.015-.026.037-.047.054-.071.024-.032.044-.065.072-.093.023-.023.052-.04.078-.06.03-.024.056-.05.088-.069h.001l9.611-5.533a.801.801 0 0 1 .8 0l9.61 5.533c.034.02.06.045.09.068.025.02.054.038.077.06.028.029.048.062.072.094.018.024.04.045.054.071.023.039.036.082.052.124.009.023.022.044.028.068zm-1.574 10.718v-9.124l-3.363 1.936-4.646 2.675v9.124l8.01-4.611zm-9.61 16.505v-9.13l-4.57 2.61-13.05 7.448v9.216l17.62-10.144zM1.602 7.719v31.068L19.22 48.93v-9.214l-9.204-5.209-.003-.002-.004-.002c-.031-.018-.057-.044-.086-.066-.025-.02-.054-.036-.076-.058l-.002-.003c-.026-.025-.044-.056-.066-.084-.02-.027-.044-.05-.06-.078l-.001-.003c-.018-.03-.029-.066-.042-.1-.013-.03-.03-.058-.038-.09v-.001c-.01-.038-.012-.078-.016-.117-.004-.03-.012-.06-.012-.09v-21.483L4.965 9.654 1.602 7.72zm8.81-5.994L2.405 6.334l8.005 4.609 8.006-4.61-8.006-4.608zm4.164 28.764l4.645-2.674V7.719l-3.363 1.936-4.646 2.675v20.096l3.364-1.937zM39.243 7.164l-8.006 4.609 8.006 4.609 8.005-4.61-8.005-4.608zm-.801 10.605l-4.646-2.675-3.363-1.936v9.124l4.645 2.674 3.364 1.937v-9.124zM20.02 38.33l11.743-6.704 5.87-3.35-8-4.606-9.211 5.303-8.395 4.833 7.993 4.524z',
    },
    {
        name: 'React 19',
        color: 'hover:text-cyan-500',
        viewBox: '0 0 24 24',
        path: 'M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z',
    },
    {
        name: 'Inertia.js 3',
        color: 'hover:text-purple-600',
        viewBox: '0 0 24 24',
        path: 'M12 0L1.605 6v12L12 24l10.395-6V6L12 0zm6.992 15.588-6.992 4.04-6.992-4.04V8.412l6.992-4.04 6.992 4.04v7.176z',
    },
    {
        name: 'Tailwind CSS 4',
        color: 'hover:text-teal-500',
        viewBox: '0 0 24 24',
        path: 'M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z',
    },
    {
        name: 'Vite 8',
        color: 'hover:text-yellow-500',
        viewBox: '0 0 24 24',
        path: 'm8.286 10.578.512-8.657a.306.306 0 0 1 .247-.282L17.377.006a.306.306 0 0 1 .353.385l-1.558 5.403a.306.306 0 0 0 .352.385l2.388-.46a.306.306 0 0 1 .332.438l-6.79 13.55-.123.19a.294.294 0 0 1-.252.14c-.177 0-.35-.152-.305-.369l1.095-5.301a.306.306 0 0 0-.388-.355l-1.433.435a.306.306 0 0 1-.389-.354l.69-3.375a.306.306 0 0 0-.37-.36l-2.32.536a.306.306 0 0 1-.374-.316zm14.976-7.926L17.284 3.74l-.544 1.887 2.077-.4a.8.8 0 0 1 .84.369.8.8 0 0 1 .034.783L12.9 19.93l-.013.025-.015.023-.122.19a.801.801 0 0 1-.672.37.826.826 0 0 1-.634-.302.8.8 0 0 1-.16-.67l1.029-4.981-1.12.34a.81.81 0 0 1-.86-.262.802.802 0 0 1-.165-.67l.63-3.08-2.027.468a.808.808 0 0 1-.768-.233.81.81 0 0 1-.217-.6l.389-6.57-7.44 1.33a.612.612 0 0 0-.48.739l4.394 17.09a.613.613 0 0 0 .728.459l17.237-4.434a.612.612 0 0 0 .459-.728L23.262 2.652z',
    },
];

export default function Welcome({ canRegister }) {
    const { user } = usePermission();

    return (
        <div className="min-h-screen bg-surface">
            <Head title="Welcome" />

            <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-surface/80 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                    <Logo />
                    <nav className="flex items-center gap-2">
                        {user ? (
                            <DashboardButton size="sm" />
                        ) : (
                            <>
                                <Button href={route('login')} variant="ghost" size="sm">
                                    Log in
                                </Button>
                                {canRegister && (
                                    <Button href={route('register')} size="sm">
                                        Get started
                                    </Button>
                                )}
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <main>
                <section className="bg-linear-to-br from-primary-50 via-surface to-primary-100/50 px-4 pt-32 pb-20 text-center sm:px-6 lg:px-8 dark:from-primary-500/10 dark:to-primary-500/5">
                    <Badge variant="primary" rounded size="lg" className="mb-6">
                        Production-ready starter kit
                    </Badge>
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl">
                        Build modern apps
                        <span className="mt-2 block text-primary-600 dark:text-primary-400">faster than ever</span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
                        A complete starter kit that combines Laravel, React, and Inertia.js with authentication, an
                        admin dashboard, user management, and beautiful UI components out of the box.
                    </p>

                    <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                        <CallToAction user={user} canRegister={canRegister} />
                    </div>

                    <h2 className="mt-16 mb-6 text-sm font-medium tracking-wider text-gray-500 uppercase">
                        Powered by
                    </h2>
                    <ul className="flex flex-wrap justify-center gap-6 sm:gap-8">
                        {TECH_STACK.map((tech) => (
                            <li
                                key={tech.name}
                                className={`flex items-center gap-2 font-medium text-gray-600 transition-colors ${tech.color}`}
                            >
                                <svg className="size-6" viewBox={tech.viewBox} fill="currentColor" aria-hidden="true">
                                    <path d={tech.path} />
                                </svg>
                                {tech.name}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                    <SectionHeader
                        title="Everything you need to build"
                        description="Stop wasting time on boilerplate. Start with a solid foundation that includes the essential features."
                    />
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {FEATURES.map((feature) => (
                            <article
                                key={feature.title}
                                className="group rounded-2xl border border-transparent bg-gray-50 p-8 transition-all duration-300 hover:border-gray-200 hover:bg-surface hover:shadow-xl"
                            >
                                <div className="mb-6 flex size-14 items-center justify-center rounded-xl bg-primary-100 text-primary-600 transition-colors duration-300 group-hover:bg-primary-600 group-hover:text-white dark:bg-primary-500/15 dark:text-primary-400">
                                    <feature.icon className="size-7" />
                                </div>
                                <h3 className="mb-3 text-xl font-bold text-gray-900">{feature.title}</h3>
                                <p className="mb-5 leading-relaxed text-gray-600">{feature.description}</p>
                                <BadgeGroup>
                                    {feature.highlights.map((highlight) => (
                                        <Badge key={highlight} variant="primary" size="sm" rounded>
                                            {highlight}
                                        </Badge>
                                    ))}
                                </BadgeGroup>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8">
                    <SectionHeader
                        title="Get started in minutes"
                        description="Clone, install, and start building. It is that simple."
                    />
                    <ol className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
                        {STEPS.map((step, index) => (
                            <li key={step.title} className="text-center">
                                <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-primary-600 text-2xl font-bold text-white">
                                    {index + 1}
                                </div>
                                <h3 className="mb-2 text-lg font-bold text-gray-900">{step.title}</h3>
                                <p className="text-gray-600">{step.description}</p>
                            </li>
                        ))}
                    </ol>

                    <div className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-xl bg-zinc-900 shadow-2xl">
                        <div className="flex items-center gap-2 bg-zinc-800 px-4 py-3" aria-hidden="true">
                            <span className="size-3 rounded-full bg-red-500" />
                            <span className="size-3 rounded-full bg-yellow-500" />
                            <span className="size-3 rounded-full bg-green-500" />
                            <span className="ml-2 text-sm text-zinc-400">Terminal</span>
                        </div>
                        <pre className="overflow-x-auto p-6 text-sm leading-relaxed text-green-400">
                            <code>
                                <span className="text-zinc-400">
                                    # Install the dependencies and prepare the database
                                </span>
                                {'\n$ composer setup\n\n'}
                                <span className="text-zinc-400"># Start the development server</span>
                                {'\n$ composer dev'}
                            </code>
                        </pre>
                    </div>
                </section>

                <section className="bg-primary-700 px-4 py-20 text-center sm:px-6 lg:px-8 dark:bg-primary-800">
                    <h2 className="mb-10 text-3xl font-bold text-white sm:text-4xl">
                        Ready to build something amazing?
                    </h2>
                    <div className="flex justify-center">
                        <CallToAction user={user} canRegister={canRegister} variant="secondary" />
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

function DashboardButton(props) {
    return (
        <Button href={route('home')} {...props}>
            Dashboard
            <ArrowRightIcon className="size-4" strokeWidth={2} />
        </Button>
    );
}

function CallToAction({ user, canRegister, variant = 'primary' }) {
    if (user) return <DashboardButton size="xl" variant={variant} />;

    if (!canRegister) {
        return (
            <Button href={route('login')} size="xl" variant={variant}>
                Log in
            </Button>
        );
    }

    return (
        <>
            <Button href={route('register')} size="xl" variant={variant}>
                <RocketLaunchIcon className="size-5" strokeWidth={2} />
                Get started
            </Button>
            {variant === 'primary' && (
                <Button href={route('login')} size="xl" variant="secondary">
                    Log in
                </Button>
            )}
        </>
    );
}

function SectionHeader({ title, description }) {
    return (
        <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg text-gray-600">{description}</p>
        </div>
    );
}

function Footer() {
    return (
        <footer className="bg-zinc-900 py-12 text-center text-zinc-400">
            &copy; {new Date().getFullYear()} {document.documentElement.dataset.appName}. Built with Laravel &amp;
            React.
        </footer>
    );
}
