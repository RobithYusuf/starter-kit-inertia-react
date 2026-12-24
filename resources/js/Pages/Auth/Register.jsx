import { useForm } from '@inertiajs/react';
import AuthHeader from '@/Components/Shared/AuthHeader';
import TextLink from '@/Components/Shared/TextLink';
import { Button, PasswordInput, TextInput } from '@/Components/UI';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        post(route('register.store'), { onFinish: () => reset('password', 'password_confirmation') });
    };

    return (
        <>
            <AuthHeader title="Create an account" description="Fill in your details to get started." />

            <form onSubmit={handleSubmit} className="space-y-5">
                <TextInput
                    label="Full name"
                    value={data.name}
                    onChange={(event) => setData('name', event.target.value)}
                    error={errors.name}
                    autoComplete="name"
                    autoFocus
                    required
                />
                <TextInput
                    label="Email address"
                    type="email"
                    value={data.email}
                    onChange={(event) => setData('email', event.target.value)}
                    error={errors.email}
                    placeholder="you@example.com"
                    autoComplete="username"
                    required
                />
                <PasswordInput
                    label="Password"
                    value={data.password}
                    onChange={(event) => setData('password', event.target.value)}
                    error={errors.password}
                    autoComplete="new-password"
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
                    Create account
                </Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
                Already have an account? <TextLink href={route('login')}>Log in</TextLink>
            </p>
        </>
    );
}
