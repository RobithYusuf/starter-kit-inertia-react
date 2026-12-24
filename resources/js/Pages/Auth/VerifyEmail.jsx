import { useForm } from '@inertiajs/react';
import AuthHeader from '@/Components/Shared/AuthHeader';
import TextLink from '@/Components/Shared/TextLink';
import { Button, Callout } from '@/Components/UI';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm();

    const handleSubmit = (event) => {
        event.preventDefault();
        post(route('verification.send'));
    };

    return (
        <>
            <AuthHeader
                title="Verify your email"
                description="Please open the link in the email we just sent you to verify your email address."
            />

            {status === 'verification-link-sent' && (
                <Callout variant="success" className="mb-5">
                    A new verification link has been sent to your email address.
                </Callout>
            )}

            <form onSubmit={handleSubmit}>
                <Button type="submit" className="w-full" size="lg" loading={processing}>
                    Resend verification email
                </Button>
            </form>

            <p className="mt-6 text-center text-sm">
                <TextLink href={route('logout')} method="post" as="button">
                    Log out
                </TextLink>
            </p>
        </>
    );
}
