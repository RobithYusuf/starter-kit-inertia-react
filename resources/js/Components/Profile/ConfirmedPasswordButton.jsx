import { useHttp } from '@inertiajs/react';
import { useState } from 'react';
import { Button, Modal, PasswordInput } from '@/Components/UI';
import { useAlert } from '@/Hooks';

/**
 * Button for a sensitive action. The user has to enter their password first,
 * unless they did so recently (see "password_timeout" in config/auth.php).
 *
 * @param {function} onConfirmed
 */
export default function ConfirmedPasswordButton({ onConfirmed, ...props }) {
    const [isOpen, setIsOpen] = useState(false);
    const status = useHttp({});
    const form = useHttp({ password: '' });
    const { error } = useAlert();

    const handleClick = async () => {
        try {
            const { confirmed } = await status.get(route('password.confirmation'));

            if (confirmed) {
                onConfirmed();
            } else {
                setIsOpen(true);
            }
        } catch {
            error('Something went wrong, please try again.');
        }
    };

    const close = () => {
        setIsOpen(false);
        form.resetAndClearErrors();
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            await form.post(route('password.confirm.store'), {
                onSuccess: () => {
                    close();
                    onConfirmed();
                },
            });
        } catch {
            error('Something went wrong, please try again.');
        }
    };

    return (
        <>
            <Button {...props} onClick={handleClick} loading={status.processing || props.loading} />

            <Modal isOpen={isOpen} onClose={close} title="Confirm your password" size="sm">
                <form onSubmit={handleSubmit} className="space-y-5 pb-2">
                    <p className="text-sm text-gray-600">For your security, please enter your password to continue.</p>
                    <PasswordInput
                        label="Password"
                        value={form.data.password}
                        onChange={(event) => form.setData('password', event.target.value)}
                        error={form.errors.password}
                        autoComplete="current-password"
                        autoFocus
                        required
                    />
                    <div className="flex justify-end gap-3">
                        <Button variant="secondary" onClick={close}>
                            Cancel
                        </Button>
                        <Button type="submit" loading={form.processing}>
                            Confirm
                        </Button>
                    </div>
                </form>
            </Modal>
        </>
    );
}
