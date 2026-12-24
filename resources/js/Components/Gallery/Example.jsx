import Card from '@/Components/UI/Card';

export default function Example({ title, description, children }) {
    return (
        <Card className="p-6">
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
            {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
            <div className="mt-4">{children}</div>
        </Card>
    );
}
