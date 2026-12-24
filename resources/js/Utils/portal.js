/**
 * Containers for elements that must be rendered on top of the page. A menu can
 * be opened inside a modal, so the containers are stacked in a fixed order.
 */
const LAYERS = {
    'modal-root': 100,
    'dropdown-root': 110,
    'tooltip-root': 120,
};

export function getPortalContainer(id = 'portal-root') {
    let container = document.getElementById(id);

    if (!container) {
        container = document.createElement('div');
        container.id = id;
        container.style.position = 'relative';
        container.style.zIndex = String(LAYERS[id] ?? 100);
        document.body.appendChild(container);
    }

    return container;
}

export const getModalContainer = () => getPortalContainer('modal-root');
export const getDropdownContainer = () => getPortalContainer('dropdown-root');
export const getTooltipContainer = () => getPortalContainer('tooltip-root');
