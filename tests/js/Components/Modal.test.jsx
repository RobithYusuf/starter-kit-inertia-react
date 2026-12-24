import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { ConfirmModal, Modal } from '@/Components/UI';

function Example() {
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState('');

    return (
        <>
            <button onClick={() => setIsOpen(true)}>Open</button>
            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Example">
                <input aria-label="Name" value={name} onChange={(event) => setName(event.target.value)} />
                <button>Save</button>
            </Modal>
        </>
    );
}

describe('Modal', () => {
    it('keeps the focus in the input while typing', async () => {
        const user = userEvent.setup();
        render(<Example />);

        await user.click(screen.getByText('Open'));
        await user.click(screen.getByLabelText('Name'));
        await user.keyboard('John');

        expect(screen.getByLabelText('Name')).toHaveProperty('value', 'John');
    });

    it('keeps the focus inside, and returns it when it closes', async () => {
        const user = userEvent.setup();
        render(<Example />);

        await user.click(screen.getByText('Open'));

        for (const label of ['Close', 'Name', 'Save', 'Close']) {
            await user.tab();
            expect(document.activeElement.getAttribute('aria-label') ?? document.activeElement.textContent).toBe(label);
        }

        await user.keyboard('{Escape}');

        expect(screen.queryByRole('dialog')).toBeNull();
        expect(document.activeElement).toBe(screen.getByText('Open'));
    });
});

describe('ConfirmModal', () => {
    it('shows a spinner until the action is finished', async () => {
        const user = userEvent.setup();
        let finish;
        const onConfirm = vi.fn(() => new Promise((resolve) => (finish = resolve)));

        render(<ConfirmModal isOpen onClose={() => {}} onConfirm={onConfirm} />);

        const button = screen.getByRole('button', { name: 'Confirm' });
        await user.click(button);
        await user.click(button);

        expect(onConfirm).toHaveBeenCalledTimes(1);
        expect(button.disabled).toBe(true);

        finish();
        await vi.waitFor(() => expect(button.disabled).toBe(false));
    });
});
