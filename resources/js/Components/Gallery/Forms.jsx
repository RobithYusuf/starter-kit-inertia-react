import { EnvelopeIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import {
    Checkbox,
    DatePicker,
    FileUpload,
    MultiSelect,
    PasswordInput,
    RadioOption,
    SearchInput,
    Select,
    TagInput,
    Textarea,
    TextInput,
    Toggle,
} from '@/Components/UI';
import Example from './Example';

const FRAMEWORKS = [
    { value: 'react', label: 'React' },
    { value: 'vue', label: 'Vue.js' },
    { value: 'angular', label: 'Angular' },
    { value: 'svelte', label: 'Svelte' },
    { value: 'solid', label: 'SolidJS' },
];

export default function Forms() {
    const [values, setValues] = useState({
        search: '',
        message: '',
        framework: '',
        frameworks: ['react'],
        plan: 'basic',
        newsletter: true,
        notifications: true,
        date: '',
        tags: ['Laravel', 'React'],
        skills: ['Design'],
        files: [],
    });

    const set = (field) => (value) => setValues((current) => ({ ...current, [field]: value }));

    return (
        <>
            <Example title="Text input">
                <div className="grid gap-6 md:grid-cols-2">
                    <TextInput label="Default" placeholder="Enter text..." />
                    <TextInput
                        label="With icon and hint"
                        icon={<EnvelopeIcon />}
                        placeholder="you@example.com"
                        hint="We never share your email address."
                    />
                    <TextInput label="Required, with error" error="This field is required." required />
                    <TextInput label="Disabled" value="You cannot change this" disabled readOnly />
                    <PasswordInput label="Password" autoComplete="off" />
                    <div>
                        <p className="mb-1.5 text-sm font-medium text-gray-700">Search</p>
                        <SearchInput value={values.search} onChange={set('search')} />
                    </div>
                </div>
            </Example>

            <Example title="Textarea">
                <Textarea
                    label="Message"
                    value={values.message}
                    onChange={(event) => set('message')(event.target.value)}
                    maxLength={200}
                    showCount
                    containerClassName="max-w-xl"
                />
            </Example>

            <Example title="Select">
                <div className="grid gap-6 md:grid-cols-2">
                    <Select label="Default" options={FRAMEWORKS} value={values.framework} onChange={set('framework')} />
                    <Select
                        label="Searchable"
                        options={FRAMEWORKS}
                        value={values.framework}
                        onChange={set('framework')}
                        searchable
                    />
                    <MultiSelect
                        label="Multiple"
                        options={FRAMEWORKS}
                        value={values.frameworks}
                        onChange={set('frameworks')}
                        maxItems={3}
                    />
                    <Select label="Disabled" options={FRAMEWORKS} disabled />
                </div>
            </Example>

            <Example title="Checkbox, radio, and toggle">
                <div className="grid gap-6 md:grid-cols-3">
                    <div className="space-y-3">
                        <Checkbox
                            label="Newsletter"
                            description="One email every month."
                            checked={values.newsletter}
                            onChange={set('newsletter')}
                        />
                        <Checkbox label="Disabled" disabled />
                    </div>
                    <div className="space-y-3">
                        {['basic', 'pro'].map((plan) => (
                            <RadioOption
                                key={plan}
                                name="plan"
                                value={plan}
                                checked={values.plan === plan}
                                onChange={set('plan')}
                                title={plan === 'basic' ? 'Basic' : 'Pro'}
                                description={plan === 'basic' ? 'For small projects.' : 'For growing teams.'}
                            />
                        ))}
                    </div>
                    <div className="space-y-4">
                        <Toggle
                            label="Notifications"
                            description="Takes effect immediately."
                            checked={values.notifications}
                            onChange={set('notifications')}
                        />
                        <Toggle label="Disabled" disabled />
                    </div>
                </div>
            </Example>

            <Example title="Date picker">
                <DatePicker label="Date" value={values.date} onChange={set('date')} className="max-w-xs" />
            </Example>

            <Example title="Tag input">
                <div className="grid gap-6 md:grid-cols-2">
                    <TagInput
                        label="With suggestions"
                        value={values.tags}
                        onChange={set('tags')}
                        suggestions={['JavaScript', 'TypeScript', 'Python', 'Go', 'PHP']}
                        maxTags={5}
                        hint="Press Enter or type a comma."
                    />
                    <TagInput
                        label="With validation"
                        value={values.skills}
                        onChange={set('skills')}
                        tagVariant="secondary"
                        validateTag={(tag) => tag.length >= 3 || 'Use at least 3 characters.'}
                    />
                </div>
            </Example>

            <Example title="File upload">
                <FileUpload
                    label="Files"
                    accept="image/*,.pdf"
                    multiple
                    value={values.files}
                    onChange={set('files')}
                    description="Images or PDF, up to 5 MB each"
                    className="max-w-xl"
                />
            </Example>
        </>
    );
}
