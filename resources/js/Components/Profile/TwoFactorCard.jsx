import { router, useForm, useHttp } from '@inertiajs/react';
import { useState } from 'react';
import ConfirmedPasswordButton from '@/Components/Profile/ConfirmedPasswordButton';
import { Badge, Button, Callout, Card, CardHeader, TextInput } from '@/Components/UI';
import { useAlert, useCopyToClipboard } from '@/Hooks';

/**
 * Enable, confirm, and disable two-factor authentication. The requests are
 * handled by Laravel Fortify.
 *
 * @param {{enabled: boolean, pending: boolean}} twoFactor - Pending means that it was
 *     enabled, but not confirmed with a code yet. It has no effect until then.
 */
export default function TwoFactorCard({ twoFactor }) {
    const [setup, setSetup] = useState(null);
    const [recoveryCodes, setRecoveryCodes] = useState(null);
    const [isBusy, setIsBusy] = useState(false);
    const http = useHttp({});
    const { success, error } = useAlert();

    const visitOptions = {
        preserveScroll: true,
        onStart: () => setIsBusy(true),
        onFinish: () => setIsBusy(false),
    };

    const load = async (callback) => {
        try {
            await callback();
        } catch {
            error('Something went wrong, please try again.');
        }
    };

    const loadSetup = () =>
        load(async () => {
            const { svg } = await http.get(route('two-factor.qr-code'));
            const { secretKey } = await http.get(route('two-factor.secret-key'));

            setSetup({ svg, secretKey });
        });

    const loadRecoveryCodes = () =>
        load(async () => setRecoveryCodes(await http.get(route('two-factor.recovery-codes'))));

    const regenerateRecoveryCodes = () =>
        load(async () => {
            await http.post(route('two-factor.regenerate-recovery-codes'));
            await loadRecoveryCodes();
            success('Your old recovery codes no longer work.');
        });

    const enable = () => router.post(route('two-factor.enable'), {}, { ...visitOptions, onSuccess: loadSetup });

    const disable = () =>
        router.delete(route('two-factor.disable'), {
            ...visitOptions,
            onSuccess: () => {
                setSetup(null);
                setRecoveryCodes(null);
            },
        });

    const handleConfirmed = () => {
        setSetup(null);
        success('Two-factor authentication is enabled.');
        loadRecoveryCodes();
    };

    return (
        <Card>
            <CardHeader
                title="Two-factor authentication"
                description="Protect your account with a code from your phone."
                actions={
                    <Badge variant={twoFactor.enabled ? 'success' : 'default'} dot rounded>
                        {twoFactor.enabled ? 'Enabled' : 'Disabled'}
                    </Badge>
                }
            />

            <div className="space-y-5 p-6">
                <p className="text-sm text-gray-600">
                    When this is enabled, you also enter a code from an authenticator app, such as Google Authenticator
                    or 1Password, when you log in.
                </p>

                {twoFactor.pending && setup && <ConfirmSetup {...setup} onConfirmed={handleConfirmed} />}
                {twoFactor.enabled && recoveryCodes && <RecoveryCodes codes={recoveryCodes} />}

                <div className="flex flex-wrap gap-3">
                    {!twoFactor.enabled && !twoFactor.pending && (
                        <ConfirmedPasswordButton onConfirmed={enable} loading={isBusy}>
                            Enable
                        </ConfirmedPasswordButton>
                    )}
                    {twoFactor.pending && !setup && (
                        <ConfirmedPasswordButton onConfirmed={loadSetup} loading={http.processing}>
                            Continue setup
                        </ConfirmedPasswordButton>
                    )}
                    {twoFactor.enabled &&
                        (recoveryCodes ? (
                            <ConfirmedPasswordButton
                                variant="secondary"
                                onConfirmed={regenerateRecoveryCodes}
                                loading={http.processing}
                            >
                                Generate new codes
                            </ConfirmedPasswordButton>
                        ) : (
                            <ConfirmedPasswordButton
                                variant="secondary"
                                onConfirmed={loadRecoveryCodes}
                                loading={http.processing}
                            >
                                Show recovery codes
                            </ConfirmedPasswordButton>
                        ))}
                    {(twoFactor.enabled || twoFactor.pending) && (
                        <ConfirmedPasswordButton
                            variant={twoFactor.enabled ? 'danger' : 'secondary'}
                            onConfirmed={disable}
                            loading={isBusy}
                        >
                            {twoFactor.enabled ? 'Disable' : 'Cancel'}
                        </ConfirmedPasswordButton>
                    )}
                </div>
            </div>
        </Card>
    );
}

function ConfirmSetup({ svg, secretKey, onConfirmed }) {
    const { data, setData, post, processing, errors, reset } = useForm({ code: '' });

    const handleSubmit = (event) => {
        event.preventDefault();
        post(route('two-factor.confirm'), {
            errorBag: 'confirmTwoFactorAuthentication',
            preserveScroll: true,
            onSuccess: onConfirmed,
            onError: () => reset(),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm font-medium text-gray-900">
                Scan this QR code with your authenticator app, then enter the code that it shows.
            </p>
            <img
                src={`data:image/svg+xml,${encodeURIComponent(svg)}`}
                alt="QR code"
                className="size-48 rounded-lg bg-white p-2"
            />
            <p className="text-sm text-gray-600">
                Or enter this key manually: <code className="font-mono break-all text-gray-900">{secretKey}</code>
            </p>
            <TextInput
                label="Authentication code"
                value={data.code}
                onChange={(event) => setData('code', event.target.value)}
                error={errors.code}
                inputMode="numeric"
                autoComplete="one-time-code"
                containerClassName="max-w-xs"
                autoFocus
                required
            />
            <Button type="submit" loading={processing}>
                Confirm
            </Button>
        </form>
    );
}

function RecoveryCodes({ codes }) {
    const { copy, copied } = useCopyToClipboard();

    return (
        <div className="space-y-3">
            <Callout variant="warning" title="Save these recovery codes in a safe place">
                They are the only way to log in when you lose your phone. Every code works once.
            </Callout>
            <ul className="grid gap-2 rounded-lg bg-gray-100 p-4 font-mono text-sm text-gray-900 sm:grid-cols-2">
                {codes.map((code) => (
                    <li key={code}>{code}</li>
                ))}
            </ul>
            <Button variant="secondary" size="sm" onClick={() => copy(codes.join('\n'))}>
                {copied ? 'Copied' : 'Copy codes'}
            </Button>
        </div>
    );
}
