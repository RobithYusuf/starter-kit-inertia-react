import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import AuthHeader from '@/Components/Shared/AuthHeader';
import { Button, TextInput } from '@/Components/UI';

export default function TwoFactorChallenge() {
    const [useRecoveryCode, setUseRecoveryCode] = useState(false);
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({ code: '', recovery_code: '' });

    const handleSubmit = (event) => {
        event.preventDefault();
        post(route('two-factor.login.store'), { onError: () => reset() });
    };

    const switchMethod = () => {
        setUseRecoveryCode(!useRecoveryCode);
        reset();
        clearErrors();
    };

    return (
        <>
            <AuthHeader
                title="Two-factor authentication"
                description={
                    useRecoveryCode
                        ? 'Enter one of the recovery codes you saved when you enabled two-factor authentication.'
                        : 'Enter the code from your authenticator app.'
                }
            />

            <form onSubmit={handleSubmit} className="space-y-5">
                {useRecoveryCode ? (
                    <TextInput
                        key="recovery_code"
                        label="Recovery code"
                        value={data.recovery_code}
                        onChange={(event) => setData('recovery_code', event.target.value)}
                        error={errors.recovery_code}
                        autoComplete="one-time-code"
                        autoFocus
                        required
                    />
                ) : (
                    <TextInput
                        key="code"
                        label="Authentication code"
                        value={data.code}
                        onChange={(event) => setData('code', event.target.value)}
                        error={errors.code}
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        className="text-center text-lg tracking-[0.5em]"
                        autoFocus
                        required
                    />
                )}

                <Button type="submit" className="w-full" size="lg" loading={processing}>
                    Log in
                </Button>
                <Button variant="link" className="w-full" onClick={switchMethod}>
                    {useRecoveryCode ? 'Use an authentication code' : 'Use a recovery code'}
                </Button>
            </form>
        </>
    );
}
