
const JadeThemes = {
    currentTheme: "classic",

    themes: {
        classic: {
            background: "#101827",
            primary: "#38bdf8",
            secondary: "#818cf8",
            text: "#ffffff"
        },

        forest: {
            background: "#14251c",
            primary: "#4ade80",
            secondary: "#a3e635",
            text: "#ffffff"
        },

        sunset: {
            background: "#2b1735",
            primary: "#fb923c",
            secondary: "#f472b6",
            text: "#ffffff"
        }
    },

    setTheme(name) {
        if (!this.themes[name]) return false;

        this.currentTheme = name;

        const theme = this.themes[name];
        const root = document.documentElement;

        root.style.setProperty("--game-bg", theme.background);
        root.style.setProperty("--game-primary", theme.primary);
        root.style.setProperty("--game-secondary", theme.secondary);
        root.style.setProperty("--game-text", theme.text);

        return true;
    },

    getTheme() {
        return this.themes[this.currentTheme];
    }
};

console.log("Jade Themes Loaded!");
