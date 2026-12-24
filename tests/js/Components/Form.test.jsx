import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
    Checkbox,
    DatePicker,
    FileUpload,
    MultiSelect,
    RadioOption,
    Select,
    TagInput,
    TextInput,
} from '@/Components/UI';

function Controlled({ component: Component, initialValue, onChange, ...props }) {
    const [value, setValue] = useState(initialValue);

    return (
        <Component
            {...props}
            value={value}
            onChange={(newValue) => {
                setValue(newValue);
                onChange(newValue);
            }}
        />
    );
}

const FRUITS = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana', disabled: true },
    { value: 'cherry', label: 'Cherry' },
];

describe('TextInput', () => {
    it('connects the label and the error to the input', () => {
        render(<TextInput label="Email" error="Invalid email." />);

        const input = screen.getByLabelText('Email');

        expect(input.getAttribute('aria-invalid')).toBe('true');
        expect(document.getElementById(input.getAttribute('aria-describedby')).textContent).toBe('Invalid email.');
    });
});

describe('Checkbox and RadioOption', () => {
    it('call onChange once with the new value', async () => {
        const user = userEvent.setup();
        const onCheck = vi.fn();
        const onSelect = vi.fn();

        render(
            <>
                <Checkbox label="Terms" onChange={(checked) => onCheck(checked)} />
                <RadioOption name="status" value={false} title="Inactive" onChange={onSelect} />
            </>,
        );

        await user.click(screen.getByText('Terms'));
        await user.click(screen.getByText('Inactive'));

        expect(onCheck.mock.calls).toEqual([[true]]);
        expect(onSelect.mock.calls).toEqual([[false]]);
    });
});

describe('Select', () => {
    it('can be used with the keyboard', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<Controlled component={Select} label="Fruit" options={FRUITS} initialValue="" onChange={onChange} />);

        await user.tab();
        await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{Enter}');
        expect(onChange).not.toHaveBeenCalled();

        await user.keyboard('{ArrowDown}{Enter}');
        expect(onChange).toHaveBeenCalledWith('cherry');
        expect(screen.queryByRole('listbox')).toBeNull();
        expect(screen.getByRole('combobox').textContent).toBe('Cherry');
    });

    it('filters the options', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(
            <Controlled
                component={Select}
                label="Fruit"
                options={FRUITS}
                initialValue=""
                onChange={onChange}
                searchable
            />,
        );

        await user.click(screen.getByRole('combobox'));
        await user.keyboard('che');
        expect(screen.getAllByRole('option')).toHaveLength(1);

        await user.click(screen.getByRole('option'));
        expect(onChange).toHaveBeenCalledWith('cherry');
    });
});

describe('MultiSelect', () => {
    it('limits the number of selected options', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(
            <Controlled
                component={MultiSelect}
                label="Fruits"
                options={[FRUITS[0], FRUITS[2]]}
                initialValue={[]}
                onChange={onChange}
                maxItems={1}
            />,
        );

        await user.click(screen.getByRole('button', { name: /Fruits/ }));
        await user.click(screen.getByLabelText('Apple'));

        expect(onChange).toHaveBeenLastCalledWith(['apple']);
        expect(screen.getByLabelText('Cherry').disabled).toBe(true);
    });
});

describe('DatePicker', () => {
    afterEach(() => vi.unstubAllEnvs());

    it.each(['Asia/Jakarta', 'America/New_York'])('returns the day that was clicked in %s', async (timeZone) => {
        vi.stubEnv('TZ', timeZone);

        const user = userEvent.setup();
        const onChange = vi.fn();
        render(
            <Controlled
                component={DatePicker}
                label="Date"
                locale="en"
                initialValue="2026-03-10"
                onChange={onChange}
                minDate="2026-03-05"
            />,
        );

        await user.click(screen.getByLabelText('Date'));
        expect(screen.getByText('March 2026')).toBeTruthy();
        expect(screen.getByRole('button', { name: /March 4, 2026/ }).disabled).toBe(true);

        await user.click(screen.getByRole('button', { name: /March 12, 2026/ }));
        expect(onChange).toHaveBeenCalledWith('2026-03-12');
        expect(screen.queryByRole('dialog')).toBeNull();
    });
});

describe('TagInput', () => {
    it('adds, validates, and removes tags', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(
            <Controlled
                component={TagInput}
                label="Tags"
                initialValue={['php']}
                onChange={onChange}
                validateTag={(tag) => tag.length > 1 || 'Too short.'}
            />,
        );

        const input = screen.getByRole('combobox');

        await user.type(input, 'react,');
        expect(onChange).toHaveBeenLastCalledWith(['php', 'react']);

        await user.type(input, 'php{Enter}');
        expect(screen.getByRole('alert').textContent).toContain('already been added');

        await user.type(input, 'x{Enter}');
        expect(screen.getByRole('alert').textContent).toBe('Too short.');

        await user.type(input, '{Backspace}');
        expect(onChange).toHaveBeenLastCalledWith(['php']);
    });
});

describe('FileUpload', () => {
    const image = new File(['x'], 'photo.png', { type: 'image/png' });
    const script = new File(['x'], 'script.sh', { type: 'text/x-sh' });
    const large = new File(['x'.repeat(20)], 'large.png', { type: 'image/png' });

    it('only accepts files that are allowed', () => {
        const onChange = vi.fn();
        render(
            <Controlled
                component={FileUpload}
                label="Files"
                initialValue={[]}
                onChange={onChange}
                accept="image/*"
                maxSize={10}
                multiple
            />,
        );

        const input = screen.getByLabelText('Files');

        fireEvent.change(input, { target: { files: [script] } });
        expect(screen.getByRole('alert').textContent).toContain('not an allowed file type');

        fireEvent.change(input, { target: { files: [large] } });
        expect(screen.getByRole('alert').textContent).toContain('larger than');
        expect(onChange).not.toHaveBeenCalled();

        fireEvent.change(input, { target: { files: [image] } });
        expect(onChange).toHaveBeenCalledWith([image]);
        expect(screen.getByText('photo.png')).toBeTruthy();
        expect(screen.queryByRole('alert')).toBeNull();
    });
});
