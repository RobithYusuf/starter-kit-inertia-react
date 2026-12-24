import { useForm } from '@inertiajs/react';
import FormActions from '@/Components/Dashboard/FormActions';
import PermissionPicker from '@/Components/Dashboard/PermissionPicker';
import Callout from '@/Components/UI/Callout';
import Card from '@/Components/UI/Card';
import { TextInput } from '@/Components/UI/Form';
import { FieldError } from '@/Components/UI/Form/Field';

/**
 * Form to create a role, or to edit one when "role" is given.
 */
export default function RoleForm({ role, permissionGroups }) {
    const { data, setData, post, put, processing, errors } = useForm({
        name: role?.name ?? '',
        permissions: role?.permissions ?? [],
    });

    // Errors of a list have keys such as "permissions.0".
    const permissionError = Object.entries(errors).find(([field]) => field.startsWith('permissions'))?.[1];

    const handleSubmit = (event) => {
        event.preventDefault();

        if (role) {
            put(route('admin.roles.update', role.id));
        } else {
            post(route('admin.roles.store'));
        }
    };

    if (role?.is_super_admin) {
        return (
            <Callout variant="info" title="This role cannot be modified">
                Super admins always have every permission, including the ones that are added later.
            </Callout>
        );
    }

    return (
        <Card className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <TextInput
                    label="Role name"
                    value={data.name}
                    onChange={(event) => setData('name', event.target.value)}
                    error={errors.name}
                    hint={
                        role?.is_default
                            ? 'The application uses this role, so it cannot be renamed.'
                            : 'Lowercase letters, numbers, and dashes, e.g. content-editor.'
                    }
                    disabled={role?.is_default}
                    containerClassName="max-w-md"
                    required
                />

                <div>
                    <PermissionPicker
                        groups={permissionGroups}
                        value={data.permissions}
                        onChange={(permissions) => setData('permissions', permissions)}
                    />
                    <FieldError>{permissionError}</FieldError>
                </div>

                <FormActions
                    cancelHref={route('admin.roles.index')}
                    submitText={role ? 'Save changes' : 'Create role'}
                    processing={processing}
                />
            </form>
        </Card>
    );
}
