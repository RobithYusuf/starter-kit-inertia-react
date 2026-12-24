import Badge from '@/Components/UI/Badge';
import { toTitleCase } from '@/Utils/formatters';

const VARIANTS = {
    'super-admin': 'purple',
    admin: 'info',
    member: 'success',
};

export default function RoleBadge({ role }) {
    if (!role) return <Badge size="sm">No role</Badge>;

    return (
        <Badge size="sm" rounded variant={VARIANTS[role]}>
            {toTitleCase(role)}
        </Badge>
    );
}
