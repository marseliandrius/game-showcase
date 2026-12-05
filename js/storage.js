const storageKey = 'game-showcase-preferences';

export function readPreferences() {
    try {
        const saved = localStorage.getItem(storageKey);
        if (!saved) return null;

        const preferences = JSON.parse(saved);
        const modes = ['any', 'single', 'coop'];

        if (!Array.isArray(preferences.genres) || !modes.includes(preferences.mode)) {
            return null;
        }

        return preferences;
    } catch {
        return null;
    }
}

export function savePreferences(preferences) {
    try {
        localStorage.setItem(storageKey, JSON.stringify(preferences));
        return true;
    } catch {
        return false;
    }
}

export function clearPreferences() {
    try {
        localStorage.removeItem(storageKey);
        return true;
    } catch {
        return false;
    }
}
