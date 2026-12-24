import { ChevronDownIcon, ChevronUpDownIcon, ChevronUpIcon } from '@heroicons/react/20/solid';

const ALIGN = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
};

/**
 * Table that scrolls horizontally on small screens.
 *
 * <Table head={<><Th>Name</Th><Th align="right">Actions</Th></>}>
 *     <tr><Td>...</Td><Td align="right">...</Td></tr>
 * </Table>
 */
export default function Table({ head, children, className = '' }) {
    return (
        <div className="overflow-x-auto">
            <table className={`min-w-full divide-y divide-gray-200 ${className}`}>
                <thead className="bg-gray-50">
                    <tr>{head}</tr>
                </thead>
                <tbody className="divide-y divide-gray-200">{children}</tbody>
            </table>
        </div>
    );
}

/**
 * Column header. Pass "field", "sort", and "onSort" to make it sortable.
 *
 * @param {string} field - Name of the column on the server
 * @param {{field: string, order: 'asc'|'desc'}} sort - Current sort order
 * @param {function} onSort - Called with the new {field, order}
 */
export function Th({ children, align = 'left', field, sort, onSort, className = '' }) {
    const isSorted = field && sort?.field === field;
    const classes = `px-6 py-3 text-xs font-medium tracking-wider text-gray-500 uppercase ${ALIGN[align]} ${className}`;

    if (!field) {
        return (
            <th scope="col" className={classes}>
                {children}
            </th>
        );
    }

    let Icon = ChevronUpDownIcon;
    let ariaSort = 'none';

    if (isSorted) {
        Icon = sort.order === 'asc' ? ChevronUpIcon : ChevronDownIcon;
        ariaSort = sort.order === 'asc' ? 'ascending' : 'descending';
    }

    return (
        <th scope="col" className={classes} aria-sort={ariaSort}>
            <button
                type="button"
                onClick={() => onSort({ field, order: isSorted && sort.order === 'asc' ? 'desc' : 'asc' })}
                className={`inline-flex items-center gap-1 tracking-wider uppercase transition-colors hover:text-gray-900 ${isSorted ? 'text-gray-900' : ''}`}
            >
                {children}
                <Icon className="size-4" />
            </button>
        </th>
    );
}

export function Td({ children, align = 'left', className = '', ...props }) {
    return (
        <td className={`px-6 py-4 text-sm whitespace-nowrap text-gray-500 ${ALIGN[align]} ${className}`} {...props}>
            {children}
        </td>
    );
}
