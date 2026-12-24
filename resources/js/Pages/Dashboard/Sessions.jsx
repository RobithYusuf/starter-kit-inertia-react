import { ComputerDesktopIcon, DevicePhoneMobileIcon, DeviceTabletIcon } from '@heroicons/react/24/outline';
import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import PageHeader from '@/Components/Dashboard/PageHeader';
import { Badge, Button, Callout, Card, CardHeader, PasswordInput } from '@/Components/UI';
import { usePermission } from '@/Hooks';
import { formatRelativeTime } from '@/Utils/formatters';

const DEVICE_ICONS = {
    desktop: ComputerDesktopIcon,
    mobile: DevicePhoneMobileIcon,
    tablet: DeviceTabletIcon,
};

export default function Sessions({ sessions, supported }) {
    const { can } = usePermission();
    const canRevoke = can('sessions.revoke');
    const hasOtherSessions = sessions.some((session) => !session.is_current_device);

    return (
        <>
            <Head title="Sessions" />
            <PageHeader
                title="Sessions"
                description="The browsers and devices where you are logged in."
                breadcrumbs={[{ label: 'Sessions' }]}
            />

            <div className="space-y-6">
                {supported ? (
                    <Card>
                        <CardHeader title="Active sessions" />
                        <ul className="divide-y divide-gray-200">
                            {sessions.map((session) => (
                                <SessionItem key={session.id} session={session} canRevoke={canRevoke} />
                            ))}
                        </ul>
                    </Card>
                ) : (
                    <Callout variant="warning" title="Sessions cannot be listed">
                        This page requires the database session driver. Set SESSION_DRIVER=database in your .env file.
                    </Callout>
                )}

                {canRevoke && hasOtherSessions && <LogOutOtherSessions />}

                <Callout variant="info" title="Do you see a device that you do not recognize?">
                    Log it out, and change your password on the profile page.
                </Callout>
            </div>
        </>
    );
}

function SessionItem({ session, canRevoke }) {
    const [isRevoking, setIsRevoking] = useState(false);
    const Icon = DEVICE_ICONS[session.device_type] ?? ComputerDesktopIcon;

    const handleRevoke = () =>
        router.delete(route('sessions.destroy', session.id), {
            preserveScroll: true,
            onStart: () => setIsRevoking(true),
            onFinish: () => setIsRevoking(false),
        });

    return (
        <li className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
            <div className="flex items-center gap-4">
                <span className="rounded-lg bg-gray-100 p-3 text-gray-600">
                    <Icon className="size-6" />
                </span>
                <div className="text-sm">
                    <p className="font-medium text-gray-900">
                        {session.browser} on {session.platform}
                    </p>
                    <p className="text-gray-500">
                        {session.ip_address}
                        {!session.is_current_device && ` · Last active ${formatRelativeTime(session.last_active)}`}
                    </p>
                </div>
            </div>

            {session.is_current_device ? (
                <Badge variant="success" dot rounded>
                    This device
                </Badge>
            ) : (
                canRevoke && (
                    <Button variant="secondary" size="sm" onClick={handleRevoke} loading={isRevoking}>
                        Log out
                    </Button>
                )
            )}
        </li>
    );
}

function LogOutOtherSessions() {
    const form = useForm({ password: '' });

    const handleSubmit = (event) => {
        event.preventDefault();
        form.delete(route('sessions.destroy-others'), {
            preserveScroll: true,
            onFinish: () => form.reset(),
        });
    };

    return (
        <Card>
            <CardHeader
                title="Log out other sessions"
                description="Enter your password to log out everywhere except on this device."
            />
            <form onSubmit={handleSubmit} className="max-w-md space-y-4 p-6">
                <PasswordInput
                    label="Password"
                    value={form.data.password}
                    onChange={(event) => form.setData('password', event.target.value)}
                    error={form.errors.password}
                    autoComplete="current-password"
                    required
                />
                <Button type="submit" variant="danger" loading={form.processing}>
                    Log out other sessions
                </Button>
            </form>
        </Card>
    );
}
