import { Head } from '@inertiajs/react';

/**
 * Title of a page that uses the AuthLayout.
 */
export default function AuthHeader({ title, description }) {
    return (
        <div className="mb-8 text-center">
            <Head title={title} />
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
            {description && <p className="mt-2 text-gray-600">{description}</p>}
        </div>
    );
}
