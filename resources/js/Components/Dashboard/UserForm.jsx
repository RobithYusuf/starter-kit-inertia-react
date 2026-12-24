import { useForm } from '@inertiajs/react';
import FormActions from '@/Components/Dashboard/FormActions';
import Card from '@/Components/UI/Card';
import { PasswordInput, RadioOption, Select, TextInput } from '@/Components/UI/Form';
import { FieldError } from '@/Components/UI/Form/Field';
import { toTitleCase } from '@/Utils/formatters';

/**
 * Form to create a user, or to edit one when "user" is given.
 */
export default function UserForm({ user, availableRoles, defaultRole = '' }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        password: '',
        password_confirmation: '',
        role: user?.role ?? (availableRoles.includes(defaultRole) ? defaultRole : ''),
        is_active: user?.is_active ?? true,
    });

    const handleSubmit = (event) => {
        event.preventDefault();

        const options = { preserveScroll: true, onError: () => reset('password', 'password_confirmation') };

        if (user) {
            put(route('admin.users.update', user.id), options);
        } else {
            post(route('admin.users.store'), options);
        }
    };

    return (
        <Card className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid gap-6 md:grid-cols-2">
                    <TextInput
                        label="Full name"
                        value={data.name}
                        onChange={(event) => setData('name', event.target.value)}
                        error={errors.name}
                        autoComplete="off"
                        required
                    />
                    <TextInput
                        label="Email address"
                        type="email"
                        value={data.email}
                        onChange={(event) => setData('email', event.target.value)}
                        error={errors.email}
                        autoComplete="off"
                        required
                    />
                    <PasswordInput
                        label={user ? 'New password' : 'Password'}
                        value={data.password}
                        onChange={(event) => setData('password', event.target.value)}
                        error={errors.password}
                        hint={user ? 'Leave empty to keep the current password.' : undefined}
                        autoComplete="new-password"
                        required={!user}
                    />
                    <PasswordInput
                        label="Confirm password"
                        value={data.password_confirmation}
                        onChange={(event) => setData('password_confirmation', event.target.value)}
                        error={errors.password_confirmation}
                        autoComplete="new-password"
                        required={!user}
                    />
                    <Select
                        label="Role"
                        value={data.role}
                        onChange={(role) => setData('role', role)}
                        options={availableRoles.map((role) => ({ value: role, label: toTitleCase(role) }))}
                        placeholder="Select a role"
                        error={errors.role}
                        hint={user?.is_self ? 'You cannot change your own role.' : undefined}
                        disabled={user?.is_self}
                        required
                    />
                </div>

                <fieldset disabled={user?.is_self}>
                    <legend className="mb-1.5 text-sm font-medium text-gray-700">Status</legend>
                    <div className="grid gap-3 md:grid-cols-2">
                        <RadioOption
                            name="is_active"
                            value={true}
                            checked={data.is_active}
                            onChange={(isActive) => setData('is_active', isActive)}
                            title="Active"
                            description="The user can log in."
                            variant="success"
                        />
                        <RadioOption
                            name="is_active"
                            value={false}
                            checked={!data.is_active}
                            onChange={(isActive) => setData('is_active', isActive)}
                            title="Inactive"
                            description="The user is logged out and cannot log in."
                            variant="danger"
                            disabled={user?.is_self}
                        />
                    </div>
                    <FieldError>{errors.is_active}</FieldError>
                </fieldset>

                <FormActions
                    cancelHref={route('admin.users.index')}
                    submitText={user ? 'Save changes' : 'Create user'}
                    processing={processing}
                />
            </form>
        </Card>
    );
}
