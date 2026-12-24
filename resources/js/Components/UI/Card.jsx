export default function Card({ children, className = '', ...props }) {
    return (
        <div
            className={`overflow-hidden rounded-xl border border-gray-200 bg-surface shadow-sm ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({ title, description, actions, className = '' }) {
    return (
        <div className={`flex items-center justify-between gap-4 border-b border-gray-200 px-6 py-4 ${className}`}>
            <div>
                <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
                {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
            </div>
            {actions}
        </div>
    );
}
