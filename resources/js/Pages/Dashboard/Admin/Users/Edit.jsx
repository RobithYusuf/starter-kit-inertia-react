import { Head } from '@inertiajs/react';
import PageHeader from '@/Components/Dashboard/PageHeader';
import UserForm from '@/Components/Dashboard/UserForm';

export default function EditUser({ user, availableRoles }) {
    return (
        <>
            <Head title={`Edit ${user.name}`} />
            <PageHeader
                title="Edit user"
                description={user.email}
                breadcrumbs={[{ label: 'Users', href: route('admin.users.index') }, { label: user.name }]}
            />
            <UserForm user={user} availableRoles={availableRoles} />
        </>
    );
}
