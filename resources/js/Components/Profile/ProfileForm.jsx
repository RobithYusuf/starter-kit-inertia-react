import { useForm } from '@inertiajs/react';
import { Button, Card, CardHeader, TextInput } from '@/Components/UI';

export default function ProfileForm({ profile, disabled }) {
    const { data, setData, put, processing, errors, isDirty } = useForm({
        name: profile.name,
        email: profile.email,
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        put(route('profile.update'), { preserveScroll: true });
    };

    return (
        <Card>
            <CardHeader title="Profile information" description="Your name and email address." />
            <form onSubmit={handleSubmit} className="space-y-5 p-6">
                <TextInput
                    label="Full name"
                    value={data.name}
                    onChange={(event) => setData('name', event.target.value)}
                    error={errors.name}
                    autoComplete="name"
                    disabled={disabled}
                    required
                />
                <TextInput
                    label="Email address"
                    type="email"
                    value={data.email}
                    onChange={(event) => setData('email', event.target.value)}
                    error={errors.email}
                    hint="You will have to verify a new email address."
                    autoComplete="email"
                    disabled={disabled}
                    required
                />
                <Button type="submit" loading={processing} disabled={disabled || !isDirty}>
                    Save changes
                </Button>
            </form>
        </Card>
    );
}
