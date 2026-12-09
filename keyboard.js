
const JadeKeyboard = {
    shortcuts: {},

    register(key, callback) {
        if (typeof callback !== "function") return false;

        this.shortcuts[key.toLowerCase()] = callback;
        return true;
    },

    remove(key) {
        delete this.shortcuts[key.toLowerCase()];
    },

    handleKey(event) {
        const key = event.key.toLowerCase();
        const callback = this.shortcuts[key];

        if (callback && !event.repeat) {
            if (
                event.target.matches("input, textarea, select") ||
                event.target.isContentEditable
            ) {
                return;
            }

            callback(event);
        }
    },

    init() {
        document.addEventListener(
            "keydown",
            this.handleKey.bind(this)
        );
    }
};

console.log("Jade Keyboard Module Loaded!");
