
const JadeAccessibility = {
    settings: {
        highContrast: false,
        largeText: false,
        reducedMotion: false
    },

    toggleHighContrast() {
        this.settings.highContrast = !this.settings.highContrast;

        document.body.classList.toggle(
            "high-contrast",
            this.settings.highContrast
        );
    },

    toggleLargeText() {
        this.settings.largeText = !this.settings.largeText;

        document.body.classList.toggle(
            "large-text",
            this.settings.largeText
        );
    },

    toggleReducedMotion() {
        this.settings.reducedMotion = !this.settings.reducedMotion;

        document.body.classList.toggle(
            "reduced-motion",
            this.settings.reducedMotion
        );
    },

    getSettings() {
        return { ...this.settings };
    }
};

console.log("Jade Accessibility Loaded!");
