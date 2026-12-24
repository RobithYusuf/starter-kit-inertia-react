import { Link } from '@inertiajs/react';

export default function TextLink({ className = '', ...props }) {
    return (
        <Link
            className={`font-medium text-primary-600 underline-offset-4 hover:underline dark:text-primary-400 ${className}`}
            {...props}
        />
    );
}
