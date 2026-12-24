import { Head } from '@inertiajs/react';
import PageHeader from '@/Components/Dashboard/PageHeader';
import UserForm from '@/Components/Dashboard/UserForm';

export default function CreateUser({ availableRoles, defaultRole }) {
    return (
        <>
            <Head title="Add user" />
            <PageHeader
                title="Add user"
                description="Create an account for someone else."
                breadcrumbs={[{ label: 'Users', href: route('admin.users.index') }, { label: 'Add user' }]}
            />
            <UserForm availableRoles={availableRoles} defaultRole={defaultRole} />
        </>
    );
}
