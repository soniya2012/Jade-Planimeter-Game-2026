
const JadeStorage = {
    save(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error("Unable to save game data:", error);
            return false;
        }
    },

    load(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(key);
            return data === null ? defaultValue : JSON.parse(data);
        } catch (error) {
            console.error("Unable to load game data:", error);
            return defaultValue;
        }
    },

    remove(key) {
        localStorage.removeItem(key);
    },

    clear() {
        localStorage.removeItem("jadeGameSettings");
        localStorage.removeItem("jadeGameProgress");
    }
};

console.log("Jade Storage Manager Loaded");
