import { router } from '@inertiajs/react';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { readStorage, writeStorage } from '@/Utils/storage';

const AlertContext = createContext(null);

export const ALERT_TYPES = ['success', 'error', 'warning', 'info'];

export const ALERT_POSITIONS = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'];

const DEFAULT_POSITION = 'top-right';

function initialPosition() {
    const position = readStorage('alertPosition');

    return ALERT_POSITIONS.includes(position) ? position : DEFAULT_POSITION;
}

export function AlertProvider({ children }) {
    const [alerts, setAlerts] = useState([]);
    const [position, setPositionState] = useState(initialPosition);
    const nextId = useRef(1);

    const removeAlert = useCallback((id) => {
        setAlerts((current) => current.filter((alert) => alert.id !== id));
    }, []);

    /**
     * Show a notification. Pass a duration of 0 to keep it until it is closed.
     */
    const addAlert = useCallback((message, type = 'info', duration = 5000) => {
        if (!message) return null;

        const id = nextId.current++;

        // Showing the same message again replaces the previous one.
        setAlerts((current) => [
            ...current.filter((alert) => alert.type !== type || alert.message !== message),
            { id, type, message, duration },
        ]);

        return id;
    }, []);

    const setPosition = useCallback((newPosition) => {
        setPositionState(newPosition);
        writeStorage('alertPosition', newPosition);
    }, []);

    // Messages sent by the server, e.g. redirect()->with('success', '...').
    useEffect(
        () =>
            router.on('flash', (event) => {
                ALERT_TYPES.forEach((type) => addAlert(event.detail.flash[type], type));
            }),
        [addAlert],
    );

    const value = useMemo(
        () => ({
            alerts,
            addAlert,
            removeAlert,
            clear: () => setAlerts([]),
            success: (message, duration) => addAlert(message, 'success', duration),
            error: (message, duration) => addAlert(message, 'error', duration),
            warning: (message, duration) => addAlert(message, 'warning', duration),
            info: (message, duration) => addAlert(message, 'info', duration),
            position,
            setPosition,
        }),
        [alerts, addAlert, removeAlert, position, setPosition],
    );

    return <AlertContext value={value}>{children}</AlertContext>;
}

export function useAlert() {
    const context = useContext(AlertContext);

    if (!context) {
        throw new Error('useAlert must be used within AlertProvider');
    }

    return context;
}
