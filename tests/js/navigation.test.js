import { describe, expect, it } from 'vitest';
import { getVisibleNavigation } from '@/config/navigation';

function visibleRoutes(permissions) {
    return getVisibleNavigation((permission) => permissions.includes(permission)).flatMap((group) =>
        group.items.map((item) => item.route),
    );
}

describe('navigation', () => {
    it('only shows what the user may open', () => {
        expect(visibleRoutes(['dashboard.member', 'profile.view'])).toEqual(['dashboard', 'profile.edit']);
        expect(visibleRoutes([])).toEqual([]);
    });

    it('shows one dashboard', () => {
        expect(visibleRoutes(['dashboard.admin', 'dashboard.member'])).toEqual(['admin.dashboard']);
    });
});
