import { Head } from '@inertiajs/react';
import PageHeader from '@/Components/Dashboard/PageHeader';
import RoleForm from '@/Components/Dashboard/RoleForm';

export default function EditRole({ role, permissionGroups }) {
    return (
        <>
            <Head title={`Edit ${role.name}`} />
            <PageHeader
                title="Edit role"
                description="Changes apply immediately to every user with this role."
                breadcrumbs={[{ label: 'Roles', href: route('admin.roles.index') }, { label: role.name }]}
            />
            <RoleForm role={role} permissionGroups={permissionGroups} />
        </>
    );
}
