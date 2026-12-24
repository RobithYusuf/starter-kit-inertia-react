import { useForm } from '@inertiajs/react';
import { Button, Card, CardHeader, PasswordInput } from '@/Components/UI';

export default function PasswordForm({ disabled }) {
    const { data, setData, put, processing, errors, reset } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        put(route('profile.password'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <Card>
            <CardHeader title="Password" description="Changing it logs you out on your other devices." />
            <form onSubmit={handleSubmit} className="space-y-5 p-6">
                <PasswordInput
                    label="Current password"
                    value={data.current_password}
                    onChange={(event) => setData('current_password', event.target.value)}
                    error={errors.current_password}
                    autoComplete="current-password"
                    disabled={disabled}
                    required
                />
                <PasswordInput
                    label="New password"
                    value={data.password}
                    onChange={(event) => setData('password', event.target.value)}
                    error={errors.password}
                    autoComplete="new-password"
                    disabled={disabled}
                    required
                />
                <PasswordInput
                    label="Confirm new password"
                    value={data.password_confirmation}
                    onChange={(event) => setData('password_confirmation', event.target.value)}
                    error={errors.password_confirmation}
                    autoComplete="new-password"
                    disabled={disabled}
                    required
                />
                <Button type="submit" loading={processing} disabled={disabled}>
                    Update password
                </Button>
            </form>
        </Card>
    );
}
