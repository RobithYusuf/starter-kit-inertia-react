import Button from '@/Components/UI/Button';
import { Checkbox } from '@/Components/UI/Form';
import { toTitleCase } from '@/Utils/formatters';

/**
 * Checkboxes for permissions, grouped by module.
 *
 * @param {Object<string, {id: number, name: string}[]>} groups
 * @param {string[]} value - Names of the selected permissions
 * @param {function} onChange - Called with the new array of names
 */
export default function PermissionPicker({ groups, value, onChange }) {
    const allNames = Object.values(groups)
        .flat()
        .map((permission) => permission.name);

    const toggle = (names, isSelected) => {
        const others = value.filter((name) => !names.includes(name));

        onChange(isSelected ? [...others, ...names] : others);
    };

    return (
        <fieldset>
            <div className="mb-3 flex items-center justify-between gap-4">
                <legend className="float-left text-sm font-medium text-gray-700">
                    Permissions{' '}
                    <span className="font-normal text-gray-500">
                        ({value.length} of {allNames.length} selected)
                    </span>
                </legend>
                <div className="flex gap-2">
                    <Button variant="ghost" size="xs" onClick={() => toggle(allNames, true)}>
                        Select all
                    </Button>
                    <Button variant="ghost" size="xs" onClick={() => toggle(allNames, false)}>
                        Clear
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {Object.entries(groups).map(([group, permissions]) => {
                    const names = permissions.map((permission) => permission.name);

                    return (
                        <div key={group} className="rounded-lg border border-gray-200 p-4">
                            <Checkbox
                                label={toTitleCase(group)}
                                checked={names.every((name) => value.includes(name))}
                                onChange={(isSelected) => toggle(names, isSelected)}
                                className="mb-3 border-b border-gray-200 pb-3"
                            />
                            <div className="space-y-2.5">
                                {permissions.map((permission) => (
                                    <Checkbox
                                        key={permission.id}
                                        size="sm"
                                        label={permission.name}
                                        checked={value.includes(permission.name)}
                                        onChange={(isSelected) => toggle([permission.name], isSelected)}
                                    />
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </fieldset>
    );
}
