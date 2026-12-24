import { BellIcon, CheckIcon, ComputerDesktopIcon, MoonIcon, SunIcon, SwatchIcon } from '@heroicons/react/24/outline';
import { Head } from '@inertiajs/react';
import PageHeader from '@/Components/Dashboard/PageHeader';
import { Card } from '@/Components/UI';
import { ALERT_POSITIONS } from '@/Contexts/AlertContext';
import { useAlert, useTheme } from '@/Hooks';
import { toTitleCase } from '@/Utils/formatters';

const APPEARANCES = [
    { value: 'light', label: 'Light', icon: SunIcon },
    { value: 'dark', label: 'Dark', icon: MoonIcon },
    { value: 'system', label: 'System', icon: ComputerDesktopIcon },
];

export default function Settings() {
    const { theme, setTheme, themes, appearance, setAppearance } = useTheme();
    const { info, position, setPosition } = useAlert();

    return (
        <>
            <Head title="Settings" />
            <PageHeader
                title="Settings"
                description="These preferences are saved in this browser."
                breadcrumbs={[{ label: 'Settings' }]}
            />

            <div className="space-y-6">
                <Section icon={SwatchIcon} title="Color theme" description="The main color of buttons and links.">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                        {Object.entries(themes).map(([key, { name, preview }]) => (
                            <Choice key={key} isSelected={theme === key} onClick={() => setTheme(key)} label={name}>
                                {preview.map((color) => (
                                    <span
                                        key={color}
                                        className="size-6 rounded-full"
                                        style={{ backgroundColor: color }}
                                    />
                                ))}
                            </Choice>
                        ))}
                    </div>
                </Section>

                <div className="grid gap-6 lg:grid-cols-2">
                    <Section icon={SunIcon} title="Appearance" description="System follows the setting of your device.">
                        <div className="grid grid-cols-3 gap-3">
                            {APPEARANCES.map(({ value, label, icon: Icon }) => (
                                <Choice
                                    key={value}
                                    isSelected={appearance === value}
                                    onClick={() => setAppearance(value)}
                                    label={label}
                                >
                                    <Icon className="size-6 text-gray-500" />
                                </Choice>
                            ))}
                        </div>
                    </Section>

                    <Section icon={BellIcon} title="Notifications" description="Where messages appear on the screen.">
                        <div className="grid grid-cols-3 gap-3">
                            {ALERT_POSITIONS.map((value) => (
                                <Choice
                                    key={value}
                                    isSelected={position === value}
                                    onClick={() => {
                                        setPosition(value);
                                        info('Notifications appear here.');
                                    }}
                                    label={toTitleCase(value)}
                                />
                            ))}
                        </div>
                    </Section>
                </div>
            </div>
        </>
    );
}

function Section({ icon: Icon, title, description, children }) {
    return (
        <Card className="p-5">
            <h2 className="flex items-center gap-2 font-semibold text-gray-900">
                <Icon className="size-5 text-gray-400" />
                {title}
            </h2>
            <p className="mt-1 mb-4 text-sm text-gray-500">{description}</p>
            {children}
        </Card>
    );
}

function Choice({ isSelected, onClick, label, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={isSelected}
            className={`relative flex flex-col items-center justify-center gap-2 rounded-xl border-2 p-3 text-sm font-medium transition-colors ${isSelected ? 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300' : 'border-gray-200 text-gray-700 hover:border-gray-300'}`}
        >
            {children && <span className="flex gap-1">{children}</span>}
            {label}
            {isSelected && (
                <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-primary-600 text-white">
                    <CheckIcon className="size-3" strokeWidth={3} />
                </span>
            )}
        </button>
    );
}
