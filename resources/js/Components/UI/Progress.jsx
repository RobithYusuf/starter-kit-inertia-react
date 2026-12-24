const BAR_SIZES = {
    xs: 'h-1',
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
    xl: 'h-6',
};

const CIRCLE_SIZES = {
    sm: { diameter: 40, text: 'text-[10px]' },
    md: { diameter: 60, text: 'text-sm' },
    lg: { diameter: 80, text: 'text-base' },
    xl: { diameter: 100, text: 'text-lg' },
};

const COLORS = {
    primary: { bar: 'bg-primary-600', circle: 'text-primary-600' },
    success: { bar: 'bg-green-600', circle: 'text-green-600' },
    warning: { bar: 'bg-yellow-500', circle: 'text-yellow-500' },
    danger: { bar: 'bg-red-600', circle: 'text-red-600' },
    info: { bar: 'bg-blue-600', circle: 'text-blue-600' },
    gray: { bar: 'bg-gray-600', circle: 'text-gray-600' },
};

function getPercentage(value, max) {
    return max > 0 ? Math.min(Math.max((value / max) * 100, 0), 100) : 0;
}

/**
 * @param {'right'|'inside'|'top'} labelPosition
 * @param {string} label - Describes what is in progress
 */
export default function Progress({
    value = 0,
    max = 100,
    size = 'md',
    color = 'primary',
    label = 'Progress',
    showLabel = false,
    labelPosition = 'right',
    animated = false,
    striped = false,
    className = '',
}) {
    const percentage = getPercentage(value, max);
    const percentageText = `${Math.round(percentage)}%`;

    return (
        <div className={`w-full ${className}`}>
            {showLabel && labelPosition === 'top' && (
                <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium text-gray-700">{label}</span>
                    <span className="text-gray-600">{percentageText}</span>
                </div>
            )}

            <div className="flex items-center gap-3">
                <div
                    role="progressbar"
                    aria-label={label}
                    aria-valuenow={Math.round(percentage)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className={`flex-1 overflow-hidden rounded-full bg-gray-200 ${BAR_SIZES[size] ?? BAR_SIZES.md}`}
                >
                    <div
                        style={{ width: `${percentage}%` }}
                        className={`flex h-full items-center justify-center rounded-full transition-[width] duration-500 ease-out ${(COLORS[color] ?? COLORS.primary).bar} ${striped ? 'bg-stripes' : ''} ${animated ? 'animate-stripes' : ''}`}
                    >
                        {showLabel && labelPosition === 'inside' && percentage > 10 && (
                            <span className="px-2 text-xs font-medium text-white">{percentageText}</span>
                        )}
                    </div>
                </div>

                {showLabel && labelPosition === 'right' && (
                    <span className="min-w-12 text-right text-sm font-medium text-gray-700">{percentageText}</span>
                )}
            </div>
        </div>
    );
}

export function CircularProgress({
    value = 0,
    max = 100,
    size = 'md',
    color = 'primary',
    label = 'Progress',
    showLabel = true,
    strokeWidth,
    className = '',
}) {
    const percentage = getPercentage(value, max);
    const { diameter, text } = CIRCLE_SIZES[size] ?? CIRCLE_SIZES.md;
    const stroke = strokeWidth ?? Math.max(diameter / 10, 4);
    const radius = (diameter - stroke) / 2;
    const circumference = radius * 2 * Math.PI;
    const circle = { cx: diameter / 2, cy: diameter / 2, r: radius, fill: 'none', stroke: 'currentColor' };

    return (
        <div
            role="progressbar"
            aria-label={label}
            aria-valuenow={Math.round(percentage)}
            aria-valuemin={0}
            aria-valuemax={100}
            className={`relative inline-flex items-center justify-center ${className}`}
        >
            <svg width={diameter} height={diameter} className="-rotate-90">
                <circle {...circle} strokeWidth={stroke} className="text-gray-200" />
                <circle
                    {...circle}
                    strokeWidth={stroke}
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - percentage / 100)}
                    className={`transition-[stroke-dashoffset] duration-500 ease-out ${(COLORS[color] ?? COLORS.primary).circle}`}
                />
            </svg>
            {showLabel && (
                <span className={`absolute font-semibold text-gray-700 ${text}`}>{Math.round(percentage)}%</span>
            )}
        </div>
    );
}
