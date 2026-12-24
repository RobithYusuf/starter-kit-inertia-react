import {
    ArrowLeftIcon,
    ClockIcon,
    ExclamationTriangleIcon,
    HomeIcon,
    LockClosedIcon,
    MagnifyingGlassIcon,
    WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import { Head } from '@inertiajs/react';
import Logo from '@/Components/Shared/Logo';
import { Button } from '@/Components/UI';

const ERRORS = {
    403: {
        icon: LockClosedIcon,
        title: 'Forbidden',
        description: 'You do not have permission to open this page.',
    },
    404: {
        icon: MagnifyingGlassIcon,
        title: 'Page not found',
        description: 'Sorry, the page you are looking for could not be found.',
    },
    429: {
        icon: ClockIcon,
        title: 'Too many requests',
        description: 'You are going a bit too fast. Please wait a moment and try again.',
    },
    500: {
        icon: ExclamationTriangleIcon,
        title: 'Server error',
        description: 'Whoops, something went wrong on our servers.',
    },
    503: {
        icon: WrenchScrewdriverIcon,
        title: 'Service unavailable',
        description: 'Sorry, we are doing some maintenance. Please check back soon.',
    },
};

/**
 * Rendered for HTTP errors, see bootstrap/app.php.
 */
export default function Error({ status }) {
    const { icon: Icon, title, description } = ERRORS[status] ?? ERRORS[500];

    return (
        <div className="flex min-h-screen flex-col">
            <Head title={title} />

            <header className="border-b border-gray-200 bg-surface px-4 py-3 sm:px-6 lg:px-8">
                <Logo />
            </header>

            <main className="flex flex-1 flex-col items-center justify-center p-6 text-center">
                <p className="text-8xl font-bold text-gray-200 sm:text-9xl">{status}</p>
                <Icon className="mt-4 size-16 text-primary-500" />
                <h1 className="mt-6 text-3xl font-bold text-gray-900">{title}</h1>
                <p className="mt-4 max-w-md text-lg text-gray-600">{description}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Button href="/">
                        <HomeIcon className="size-4" strokeWidth={2} />
                        Go to homepage
                    </Button>
                    <Button variant="secondary" onClick={() => window.history.back()}>
                        <ArrowLeftIcon className="size-4" strokeWidth={2} />
                        Go back
                    </Button>
                </div>
            </main>
        </div>
    );
}
