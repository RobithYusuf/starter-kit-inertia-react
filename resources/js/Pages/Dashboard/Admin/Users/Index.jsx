import { PencilSquareIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import DeleteModal from '@/Components/Dashboard/DeleteModal';
import PageHeader from '@/Components/Dashboard/PageHeader';
import RoleBadge from '@/Components/Dashboard/RoleBadge';
import {
    Avatar,
    Badge,
    Button,
    Card,
    EmptySearch,
    Pagination,
    SearchInput,
    Select,
    Table,
    Td,
    Th,
} from '@/Components/UI';
import { useFilters, usePermission } from '@/Hooks';
import { formatDateShort, toTitleCase } from '@/Utils/formatters';

const STATUS_OPTIONS = [
    { value: '', label: 'All statuses' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
];

export default function UsersIndex({ users, filters: initialFilters, availableRoles, perPageOptions }) {
    const { can } = usePermission();
    const { filters, setFilters, isLoading } = useFilters(route('admin.users.index'), initialFilters);
    const [userToDelete, setUserToDelete] = useState(null);

    const roleOptions = [
        { value: '', label: 'All roles' },
        ...availableRoles.map((role) => ({ value: role, label: toTitleCase(role) })),
    ];

    const sortProps = {
        sort: { field: filters.sort_field, order: filters.sort_order },
        onSort: ({ field, order }) => setFilters({ sort_field: field, sort_order: order }),
    };

    return (
        <>
            <Head title="Users" />
            <PageHeader
                title="Users"
                description="Manage the accounts of this application."
                breadcrumbs={[{ label: 'Users' }]}
            >
                {can('user.create') && (
                    <Button href={route('admin.users.create')}>
                        <PlusIcon className="size-4" strokeWidth={2} />
                        Add user
                    </Button>
                )}
            </PageHeader>

            <Card>
                <div className="flex flex-wrap gap-3 border-b border-gray-200 p-4">
                    <SearchInput
                        value={filters.search}
                        onChange={(search) => setFilters({ search }, search === '' ? 0 : 400)}
                        placeholder="Search by name or email..."
                        loading={isLoading}
                        className="min-w-60 flex-1"
                    />
                    <Select
                        ariaLabel="Filter by role"
                        value={filters.role}
                        onChange={(role) => setFilters({ role })}
                        options={roleOptions}
                        className="w-full sm:w-44"
                    />
                    <Select
                        ariaLabel="Filter by status"
                        value={filters.status}
                        onChange={(status) => setFilters({ status })}
                        options={STATUS_OPTIONS}
                        className="w-full sm:w-40"
                    />
                    <Select
                        ariaLabel="Users per page"
                        value={filters.per_page}
                        onChange={(perPage) => setFilters({ per_page: perPage })}
                        options={perPageOptions.map((value) => ({ value, label: `${value} per page` }))}
                        className="w-full sm:w-36"
                    />
                </div>

                {users.data.length === 0 ? (
                    <EmptySearch
                        query={initialFilters.search}
                        onClear={() => setFilters({ search: '', role: '', status: '' })}
                    />
                ) : (
                    <Table
                        head={
                            <>
                                <Th field="name" {...sortProps}>
                                    User
                                </Th>
                                <Th>Role</Th>
                                <Th field="is_active" {...sortProps}>
                                    Status
                                </Th>
                                <Th field="created_at" {...sortProps}>
                                    Joined
                                </Th>
                                <Th align="right">Actions</Th>
                            </>
                        }
                    >
                        {users.data.map((user) => (
                            <tr key={user.id} className="transition-colors hover:bg-gray-50">
                                <Td>
                                    <div className="flex items-center gap-3">
                                        <Avatar name={user.name} />
                                        <div>
                                            <p className="font-medium text-gray-900">{user.name}</p>
                                            <p>{user.email}</p>
                                        </div>
                                    </div>
                                </Td>
                                <Td>
                                    <RoleBadge role={user.role} />
                                </Td>
                                <Td>
                                    <Badge size="sm" rounded dot variant={user.is_active ? 'success' : 'danger'}>
                                        {user.is_active ? 'Active' : 'Inactive'}
                                    </Badge>
                                </Td>
                                <Td>{formatDateShort(user.created_at)}</Td>
                                <Td align="right">
                                    <div className="flex justify-end gap-1">
                                        {user.can.update && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                href={route('admin.users.edit', user.id)}
                                                aria-label={`Edit ${user.name}`}
                                            >
                                                <PencilSquareIcon className="size-4" />
                                            </Button>
                                        )}
                                        {user.can.delete && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => setUserToDelete(user)}
                                                aria-label={`Delete ${user.name}`}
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

                <Pagination {...users} />
            </Card>

            <DeleteModal
                url={userToDelete && route('admin.users.destroy', userToDelete.id)}
                onClose={() => setUserToDelete(null)}
                title="Delete user?"
                message={`The account of ${userToDelete?.name} will be permanently deleted.`}
            />
        </>
    );
}
