import { PencilSquareIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import DeleteModal from '@/Components/Dashboard/DeleteModal';
import PageHeader from '@/Components/Dashboard/PageHeader';
import RoleBadge from '@/Components/Dashboard/RoleBadge';
import { Button, Card, EmptySearch, Pagination, SearchInput, Table, Td, Th } from '@/Components/UI';
import { useFilters, usePermission } from '@/Hooks';
import { formatNumber } from '@/Utils/formatters';

export default function RolesIndex({ roles, filters: initialFilters }) {
    const { can } = usePermission();
    const { filters, setFilters, isLoading } = useFilters(route('admin.roles.index'), initialFilters);
    const [roleToDelete, setRoleToDelete] = useState(null);

    return (
        <>
            <Head title="Roles" />
            <PageHeader
                title="Roles"
                description="A role is a set of permissions that you give to users."
                breadcrumbs={[{ label: 'Roles' }]}
            >
                {can('role.create') && (
                    <Button href={route('admin.roles.create')}>
                        <PlusIcon className="size-4" strokeWidth={2} />
                        Add role
                    </Button>
                )}
            </PageHeader>

            <Card>
                <div className="border-b border-gray-200 p-4">
                    <SearchInput
                        value={filters.search}
                        onChange={(search) => setFilters({ search }, search === '' ? 0 : 400)}
                        placeholder="Search roles..."
                        loading={isLoading}
                        className="max-w-md"
                    />
                </div>

                {roles.data.length === 0 ? (
                    <EmptySearch query={initialFilters.search} onClear={() => setFilters({ search: '' })} />
                ) : (
                    <Table
                        head={
                            <>
                                <Th>Role</Th>
                                <Th>Permissions</Th>
                                <Th>Users</Th>
                                <Th align="right">Actions</Th>
                            </>
                        }
                    >
                        {roles.data.map((role) => (
                            <tr key={role.id} className="transition-colors hover:bg-gray-50">
                                <Td>
                                    <RoleBadge role={role.name} />
                                </Td>
                                <Td>{role.is_super_admin ? 'All' : formatNumber(role.permissions_count)}</Td>
                                <Td>{formatNumber(role.users_count)}</Td>
                                <Td align="right">
                                    <div className="flex justify-end gap-1">
                                        {role.can.update && !role.is_super_admin && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                href={route('admin.roles.edit', role.id)}
                                                aria-label={`Edit ${role.name}`}
                                            >
                                                <PencilSquareIcon className="size-4" />
                                            </Button>
                                        )}
                                        {role.can.delete && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => setRoleToDelete(role)}
                                                aria-label={`Delete ${role.name}`}
                                            >
                                                <TrashIcon className="size-4 text-red-600 dark:text-red-400" />
                                            </Button>
                                        )}
                                    </div>
                                </Td>
                            </tr>
                        ))}
                    </Table>
                )}

                <Pagination {...roles} />
            </Card>

            <DeleteModal
                url={roleToDelete && route('admin.roles.destroy', roleToDelete.id)}
                onClose={() => setRoleToDelete(null)}
                title="Delete role?"
                message={`The role "${roleToDelete?.name}" will be permanently deleted.`}
            />
        </>
    );
}
