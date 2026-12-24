import { Head } from '@inertiajs/react';
import PageHeader from '@/Components/Dashboard/PageHeader';
import RoleForm from '@/Components/Dashboard/RoleForm';

export default function CreateRole({ permissionGroups }) {
    return (
        <>
            <Head title="Add role" />
            <PageHeader
                title="Add role"
                description="Choose what users with this role are allowed to do."
                breadcrumbs={[{ label: 'Roles', href: route('admin.roles.index') }, { label: 'Add role' }]}
            />
            <RoleForm permissionGroups={permissionGroups} />
        </>
    );
}
