import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from '@/Components/UI';

describe('Dropdown', () => {
    it('can be used with the keyboard', async () => {
        const user = userEvent.setup();
        const onDelete = vi.fn();
        render(
            <Dropdown>
                <DropdownTrigger>
                    <Button>Options</Button>
                </DropdownTrigger>
                <DropdownMenu>
                    <DropdownItem>Edit</DropdownItem>
                    <DropdownItem onClick={onDelete}>Delete</DropdownItem>
                </DropdownMenu>
            </Dropdown>,
        );

        const trigger = screen.getByRole('button', { name: 'Options' });

        await user.tab();
        await user.keyboard('{Enter}');
        expect(trigger.getAttribute('aria-expanded')).toBe('true');

        await user.keyboard('{ArrowDown}{ArrowDown}{Enter}');
        expect(onDelete).toHaveBeenCalledTimes(1);
        expect(screen.queryByRole('menu')).toBeNull();
        expect(document.activeElement).toBe(trigger);
    });

    it('closes when the user clicks somewhere else', async () => {
        const user = userEvent.setup();
        render(
            <>
                <p>Outside</p>
                <Dropdown>
                    <DropdownTrigger>
                        <Button>Options</Button>
                    </DropdownTrigger>
                    <DropdownMenu>
                        <DropdownItem>Edit</DropdownItem>
                    </DropdownMenu>
                </Dropdown>
            </>,
        );

        await user.click(screen.getByText('Options'));
        expect(screen.getByRole('menu')).toBeTruthy();

        await user.click(screen.getByText('Outside'));
        expect(screen.queryByRole('menu')).toBeNull();
    });
});
