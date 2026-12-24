import { useForm } from '@inertiajs/react';
import AuthHeader from '@/Components/Shared/AuthHeader';
import TextLink from '@/Components/Shared/TextLink';
import { Button, Callout, TextInput } from '@/Components/UI';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({ email: '' });

    const handleSubmit = (event) => {
        event.preventDefault();
        post(route('password.email'));
    };

    return (
        <>
            <AuthHeader
                title="Forgot password"
                description="Enter your email address and we will send you a link to choose a new password."
            />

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

                <Button type="submit" className="w-full" size="lg" loading={processing}>
                    Send reset link
                </Button>
            </form>

            <p className="mt-6 text-center text-sm">
                <TextLink href={route('login')}>Back to log in</TextLink>
            </p>
        </>
    );
}
