import { Head, useForm } from '@inertiajs/react';
import FormActions from '@/Components/Dashboard/FormActions';
import PageHeader from '@/Components/Dashboard/PageHeader';
import { Callout, Card, MultiSelect, TextInput } from '@/Components/UI';
import { toTitleCase } from '@/Utils/formatters';

export default function CreatePermission({ groups, roles }) {
    const { data, setData, post, processing, errors } = useForm({ name: '', roles: [] });

    const handleSubmit = (event) => {
        event.preventDefault();
        post(route('admin.permissions.store'));
    };

    return (
        <>
            <Head title="Add permission" />
            <PageHeader
                title="Add permission"
                description="Create a permission for a feature that you are building."
                breadcrumbs={[
                    { label: 'Permissions', href: route('admin.permissions.index') },
                    { label: 'Add permission' },
                ]}
            />

            <Card className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <Callout variant="info">
                        A permission only has an effect when the code checks it. Add it to config/access.php as well, so
                        it also exists in your other environments.
                    </Callout>

                    <div className="grid gap-6 md:grid-cols-2">
                        <TextInput
                            label="Permission name"
                            value={data.name}
                            onChange={(event) => setData('name', event.target.value)}
                            error={errors.name}
                            hint={`Format: module.action. Existing modules: ${groups.join(', ')}.`}
                            placeholder="report.view"
                            autoFocus
                            required
                        />
                        <MultiSelect
                            label="Give it to these roles"
                            value={data.roles}
                            onChange={(selected) => setData('roles', selected)}
                            options={roles.map((role) => ({ value: role, label: toTitleCase(role) }))}
                            placeholder="Select roles"
                            error={errors.roles}
                        />
                    </div>

                    <FormActions
                        cancelHref={route('admin.permissions.index')}
                        submitText="Create permission"
                        processing={processing}
                    />
                </form>
            </Card>
        </>
    );
}
