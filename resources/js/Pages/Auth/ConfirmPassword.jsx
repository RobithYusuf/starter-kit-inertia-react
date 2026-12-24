import { useForm } from '@inertiajs/react';
import AuthHeader from '@/Components/Shared/AuthHeader';
import { Button, PasswordInput } from '@/Components/UI';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({ password: '' });

    const handleSubmit = (event) => {
        event.preventDefault();
        post(route('password.confirm.store'), { onFinish: () => reset() });
    };

    return (
        <>
            <AuthHeader
                title="Confirm password"
                description="This is a secure area. Please confirm your password before continuing."
            />

            <form onSubmit={handleSubmit} className="space-y-5">
                <PasswordInput
                    label="Password"
                    value={data.password}
                    onChange={(event) => setData('password', event.target.value)}
                    error={errors.password}
                    autoComplete="current-password"
                    autoFocus
                    required
                />

                <Button type="submit" className="w-full" size="lg" loading={processing}>
                    Confirm
                </Button>
            </form>
        </>
    );
}
