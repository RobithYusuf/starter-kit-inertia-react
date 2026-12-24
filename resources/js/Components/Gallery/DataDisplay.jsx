import { UsersIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import {
    Avatar,
    AvatarGroup,
    Badge,
    BadgeGroup,
    EmptyState,
    StatCard,
    StatCardGroup,
    Table,
    Td,
    Th,
} from '@/Components/UI';
import { useAlert } from '@/Hooks';
import { formatCurrency } from '@/Utils/formatters';
import Example from './Example';

const PRODUCTS = [
    { name: 'Keyboard', price: 450000 },
    { name: 'Monitor', price: 2750000 },
    { name: 'Mouse', price: 185000 },
];

const PEOPLE = ['John Doe', 'Jane Smith', 'Bob Wilson', 'Alice Brown', 'Charlie Davis'].map((name) => ({ name }));

export default function DataDisplay() {
    const { info } = useAlert();
    const [sort, setSort] = useState({ field: 'name', order: 'asc' });

    const products = PRODUCTS.toSorted((a, b) => {
        const order = sort.field === 'price' ? a.price - b.price : a.name.localeCompare(b.name);

        return sort.order === 'asc' ? order : -order;
    });

    return (
        <>
            <Example title="Table" description="Click on a header to sort.">
                <Table
                    head={
                        <>
                            <Th field="name" sort={sort} onSort={setSort}>
                                Product
                            </Th>
                            <Th field="price" sort={sort} onSort={setSort} align="right">
                                Price
                            </Th>
                        </>
                    }
                >
                    {products.map((product) => (
                        <tr key={product.name}>
                            <Td className="font-medium text-gray-900">{product.name}</Td>
                            <Td align="right">{formatCurrency(product.price)}</Td>
                        </tr>
                    ))}
                </Table>
            </Example>

            <Example title="Badge">
                <BadgeGroup>
                    <Badge>Default</Badge>
                    <Badge variant="primary">Primary</Badge>
                    <Badge variant="success">Success</Badge>
                    <Badge variant="warning">Warning</Badge>
                    <Badge variant="danger">Danger</Badge>
                    <Badge variant="info">Info</Badge>
                    <Badge variant="purple">Purple</Badge>
                    <Badge variant="success" dot rounded>
                        With dot
                    </Badge>
                    <Badge removable onRemove={() => info('Badge removed.')}>
                        Removable
                    </Badge>
                </BadgeGroup>
            </Example>

            <Example title="Avatar">
                <div className="flex flex-wrap items-center gap-6">
                    <Avatar name="John Doe" size="sm" />
                    <Avatar name="Jane Smith" status="online" />
                    <Avatar name="Bob Wilson" size="lg" shape="rounded" />
                    <Avatar size="xl" status="away" />
                    <AvatarGroup avatars={PEOPLE} max={3} />
                </div>
            </Example>

            <Example title="Stat card">
                <StatCardGroup>
                    <StatCard
                        title="Users"
                        value="1,234"
                        icon={<UsersIcon />}
                        trend={{ value: 12, direction: 'up', label: 'Compared to last month' }}
                    />
                    <StatCard title="Revenue" value="$45.2k" color="success" trend={{ value: 8, direction: 'up' }} />
                    <StatCard title="Orders" value="567" color="warning" trend={{ value: 3, direction: 'down' }} />
                    <StatCard title="Loading" color="info" loading />
                </StatCardGroup>
            </Example>

            <Example title="Empty state">
                <EmptyState
                    title="No items yet"
                    description="Get started by creating your first item."
                    actionLabel="Create item"
                    onAction={() => info('You clicked on the action.')}
                />
            </Example>
        </>
    );
}
