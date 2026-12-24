import { ComputerDesktopIcon, EnvelopeIcon, ShieldCheckIcon, UserIcon } from '@heroicons/react/24/outline';
import { Head, Link } from '@inertiajs/react';
import { Card, StatCard, StatCardGroup } from '@/Components/UI';
import { usePermission } from '@/Hooks';
import { toTitleCase } from '@/Utils/formatters';

export default function MemberDashboard() {
    const { user, can } = usePermission();

    return (
        <div className="space-y-6">
            <Head title="Dashboard" />

            <Card className="p-6">
                <h1 className="mb-2 text-xl font-semibold text-gray-900">Welcome back, {user.name}!</h1>
                <p className="text-gray-600">
                    This is your dashboard. You can manage your profile and view your sessions from here.
                </p>
            </Card>

            <StatCardGroup columns={2}>
                <StatCard title="Your role" value={toTitleCase(user.roles[0]) || 'None'} icon={<ShieldCheckIcon />} />
                <StatCard title="Email" value={user.email} color="success" icon={<EnvelopeIcon />} />
            </StatCardGroup>

            <Card className="p-6">
                <h2 className="mb-4 text-lg font-semibold text-gray-900">Quick actions</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {can('profile.view') && (
                        <QuickAction href={route('profile.edit')} icon={UserIcon} label="Edit profile" />
                    )}
                    {can('sessions.view') && (
                        <QuickAction
                            href={route('sessions.index')}
                            icon={ComputerDesktopIcon}
                            label="Manage sessions"
                        />
                    )}
                </div>
            </Card>
        </div>
    );
}

function QuickAction({ href, icon: Icon, label }) {
    return (
        <Link
            href={href}
            className="flex items-center gap-3 rounded-lg border border-gray-200 p-4 font-medium text-gray-700 transition-colors hover:border-primary-500 hover:bg-gray-50"
        >
            <Icon className="size-5 text-gray-400" />
            {label}
        </Link>
    );
}
