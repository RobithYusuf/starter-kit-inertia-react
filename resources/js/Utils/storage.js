/**
 * localStorage throws when the browser blocks it (private mode, strict privacy
 * settings), which must never break the page.
 */

export function readStorage(key, fallback = null) {
    try {
        return window.localStorage.getItem(key) ?? fallback;
    } catch {
        return fallback;
    }
}

export function writeStorage(key, value) {
    try {
        window.localStorage.setItem(key, value);
    } catch {
        // The preference simply is not remembered.
    }
}
