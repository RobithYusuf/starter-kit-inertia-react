import Breadcrumb from '@/Components/UI/Breadcrumb';
import Card from '@/Components/UI/Card';

/**
 * Title of a dashboard page.
 *
 * @param {{label: string, href?: string}[]} breadcrumbs - The dashboard is added automatically
 * @param {React.ReactNode} children - Buttons on the right
 */
export default function PageHeader({ title, description, breadcrumbs = [], children }) {
    return (
        <div className="mb-6">
            <Breadcrumb items={[{ label: 'Dashboard', href: route('home') }, ...breadcrumbs]} className="mb-4" />

            <Card className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                <div className="min-w-0">
                    <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">{title}</h1>
                    {description && <p className="mt-1 text-sm text-gray-600">{description}</p>}
                </div>
                {children && <div className="flex flex-wrap gap-3">{children}</div>}
            </Card>
        </div>
    );
}
