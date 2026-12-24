import { useForm } from '@inertiajs/react';
import AuthHeader from '@/Components/Shared/AuthHeader';
import TextLink from '@/Components/Shared/TextLink';
import { Button, Callout, Checkbox, PasswordInput, TextInput } from '@/Components/UI';

export default function Login({ status, canRegister, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        post(route('login.store'), { onFinish: () => reset('password') });
    };

    return (
        <>
            <AuthHeader title="Log in" description="Welcome back! Sign in to your account." />

            {status && (
                <Callout variant="success" className="mb-5">
                    {status}
                </Callout>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <TextInput
                    label="Email address"
                    type="email"
                    value={data.email}
                    onChange={(event) => setData('email', event.target.value)}
                    error={errors.email}
                    placeholder="you@example.com"
                    autoComplete="username"
                    autoFocus
                    required
                />
                <PasswordInput
                    label="Password"
                    value={data.password}
                    onChange={(event) => setData('password', event.target.value)}
                    error={errors.password}
                    autoComplete="current-password"
                    required
                />

                <div className="flex items-center justify-between gap-4 text-sm">
                    <Checkbox
                        label="Remember me"
                        checked={data.remember}
                        onChange={(checked) => setData('remember', checked)}
                    />
                    {canResetPassword && <TextLink href={route('password.request')}>Forgot password?</TextLink>}
                </div>

                <Button type="submit" className="w-full" size="lg" loading={processing}>
                    Log in
                </Button>
            </form>

            {canRegister && (
                <p className="mt-6 text-center text-sm text-gray-600">
                    Don&apos;t have an account? <TextLink href={route('register')}>Sign up</TextLink>
                </p>
            )}
        </>
    );
}
