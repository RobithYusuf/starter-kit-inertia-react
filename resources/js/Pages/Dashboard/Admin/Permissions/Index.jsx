import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Head, router } from '@inertiajs/react';
import { Fragment, useState } from 'react';
import DeleteModal from '@/Components/Dashboard/DeleteModal';
import PageHeader from '@/Components/Dashboard/PageHeader';
import { Button, Callout, Card, Checkbox, Table, Td, Th } from '@/Components/UI';
import { usePermission } from '@/Hooks';
import { toTitleCase } from '@/Utils/formatters';

export default function PermissionsIndex({ roles, permissionGroups }) {
    const { isSuperAdmin } = usePermission();
    const [savingKey, setSavingKey] = useState(null);
    const [permissionToDelete, setPermissionToDelete] = useState(null);

    const handleToggle = (permission, role, enabled) =>
        router.put(
            route('admin.permissions.toggle'),
            { permission_id: permission.id, role_id: role.id, enabled },
            {
                preserveScroll: true,
                preserveState: true,
                onStart: () => setSavingKey(`${permission.id}-${role.id}`),
                onFinish: () => setSavingKey(null),
            },
        );

    return (
        <>
            <Head title="Permissions" />
            <PageHeader
                title="Permissions"
                description="Decide which role may do what. Changes are saved immediately."
                breadcrumbs={[{ label: 'Permissions' }]}
            >
                {isSuperAdmin() && (
                    <Button href={route('admin.permissions.create')}>
                        <PlusIcon className="size-4" strokeWidth={2} />
                        Add permission
                    </Button>
                )}
            </PageHeader>

            <Card className="mb-6">
                <Table
                    head={
                        <>
                            <Th>Permission</Th>
                            {roles.map((role) => (
                                <Th key={role.id} align="center">
                                    {toTitleCase(role.name)}
                                </Th>
                            ))}
                            {isSuperAdmin() && (
                                <Th align="right">
                                    <span className="sr-only">Actions</span>
                                </Th>
                            )}
                        </>
                    }
                >
                    {permissionGroups.map((group) => (
                        <Fragment key={group.name}>
                            <tr className="bg-gray-50">
                                <th
                                    scope="colgroup"
                                    colSpan={roles.length + (isSuperAdmin() ? 2 : 1)}
                                    className="px-6 py-2 text-left text-sm font-semibold text-gray-900"
                                >
                                    {toTitleCase(group.name)}
                                </th>
                            </tr>
                            {group.permissions.map((permission) => (
                                <tr key={permission.id}>
                                    <Td className="font-mono text-gray-700">{permission.name}</Td>
                                    {roles.map((role) => (
                                        <Td key={role.id} align="center">
                                            <Checkbox
                                                checked={permission.role_ids.includes(role.id)}
                                                disabled={
                                                    !role.can_update ||
                                                    !permission.can_grant ||
                                                    savingKey === `${permission.id}-${role.id}`
                                                }
                                                onChange={(enabled) => handleToggle(permission, role, enabled)}
                                                aria-label={`${permission.name} for ${role.name}`}
                                                className="justify-center"
                                            />
                                        </Td>
                                    ))}
                                    {isSuperAdmin() && (
                                        <Td align="right" className="py-2!">
                                            {!permission.is_system && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => setPermissionToDelete(permission)}
                                                    aria-label={`Delete ${permission.name}`}
                                                >
                                                    <TrashIcon className="size-4 text-red-600 dark:text-red-400" />
                                                </Button>
                                            )}
                                        </Td>
                                    )}
                                </tr>
                            ))}
                        </Fragment>
                    ))}
                </Table>
            </Card>

            <Callout variant="info" title="Some checkboxes cannot be changed">
                Super admins always have every permission. For other roles, you can only grant permissions that you have
                yourself.
            </Callout>

            <DeleteModal
                url={permissionToDelete && route('admin.permissions.destroy', permissionToDelete.id)}
                onClose={() => setPermissionToDelete(null)}
                title="Delete permission?"
                message={`"${permissionToDelete?.name}" will be removed from every role.`}
            />
        </>
    );
}
