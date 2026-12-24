import { CheckBadgeIcon, UserPlusIcon, UsersIcon, BoltIcon } from '@heroicons/react/24/outline';
import { Head } from '@inertiajs/react';
import PageHeader from '@/Components/Dashboard/PageHeader';
import RoleBadge from '@/Components/Dashboard/RoleBadge';
import { Avatar, Button, Card, CardHeader, EmptyState, StatCard, StatCardGroup, Table, Td, Th } from '@/Components/UI';
import { usePermission } from '@/Hooks';
import { formatDateShort, formatNumber } from '@/Utils/formatters';

export default function AdminDashboard({ stats, recentUsers }) {
    const { user, can } = usePermission();

    return (
        <>
            <Head title="Dashboard" />
            <PageHeader title="Dashboard" description={`Welcome back, ${user.name}!`} />

            <StatCardGroup columns={4} className="mb-6">
                <StatCard title="Total users" value={formatNumber(stats.total_users)} icon={<UsersIcon />} />
                <StatCard
                    title="Active users"
                    value={formatNumber(stats.active_users)}
                    icon={<BoltIcon />}
                    color="success"
                />
                <StatCard
                    title="Verified emails"
                    value={formatNumber(stats.verified_users)}
                    icon={<CheckBadgeIcon />}
                    color="info"
                />
                <StatCard
                    title="New users"
                    value={formatNumber(stats.new_users)}
                    description="In the last 30 days"
                    icon={<UserPlusIcon />}
                    color="warning"
                />
            </StatCardGroup>

            <Card>
                <CardHeader
                    title="Recent users"
                    actions={
                        can('user.view') && (
                            <Button variant="secondary" size="sm" href={route('admin.users.index')}>
                                View all
                            </Button>
                        )
                    }
                />
                {recentUsers.length === 0 ? (
                    <EmptyState title="No users yet" />
                ) : (
                    <Table
                        head={
                            <>
                                <Th>User</Th>
                                <Th>Role</Th>
                                <Th>Joined</Th>
                            </>
                        }
                    >
                        {recentUsers.map((recentUser) => (
                            <tr key={recentUser.id}>
                                <Td>
                                    <div className="flex items-center gap-3">
                                        <Avatar name={recentUser.name} />
                                        <div>
                                            <p className="font-medium text-gray-900">{recentUser.name}</p>
                                            <p>{recentUser.email}</p>
                                        </div>
                                    </div>
                                </Td>
                                <Td>
                                    <RoleBadge role={recentUser.role} />
                                </Td>
                                <Td>{formatDateShort(recentUser.created_at)}</Td>
                            </tr>
                        ))}
                    </Table>
                )}
            </Card>
        </>
    );
}
