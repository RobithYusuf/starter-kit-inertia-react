import { useForm } from '@inertiajs/react';
import AuthHeader from '@/Components/Shared/AuthHeader';
import { Button, PasswordInput, TextInput } from '@/Components/UI';

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token,
        email: email ?? '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        post(route('password.update'), { onFinish: () => reset('password', 'password_confirmation') });
    };

    return (
        <>
            <AuthHeader title="Reset password" description="Choose a new password for your account." />

            <form onSubmit={handleSubmit} className="space-y-5">
                <TextInput
                    label="Email address"
                    type="email"
                    value={data.email}
                    onChange={(event) => setData('email', event.target.value)}
                    error={errors.email}
                    autoComplete="username"
                    required
                />
                <PasswordInput
                    label="New password"
                    value={data.password}
                    onChange={(event) => setData('password', event.target.value)}
                    error={errors.password}
                    autoComplete="new-password"
                    autoFocus
                    required
                />
                <PasswordInput
                    label="Confirm password"
                    value={data.password_confirmation}
                    onChange={(event) => setData('password_confirmation', event.target.value)}
                    error={errors.password_confirmation}
                    autoComplete="new-password"
                    required
                />

                <Button type="submit" className="w-full" size="lg" loading={processing}>
                    Reset password
                </Button>
            </form>
        </>
    );
}
