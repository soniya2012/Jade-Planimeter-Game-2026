
const JadeDifficulty = {
    current: "easy",

    modes: {
        easy: {
            name: "Easy",
            timeLimit: 180,
            scoreMultiplier: 1,
            hintEnabled: true
        },

        medium: {
            name: "Medium",
            timeLimit: 120,
            scoreMultiplier: 1.5,
            hintEnabled: true
        },

        hard: {
            name: "Hard",
            timeLimit: 60,
            scoreMultiplier: 2,
            hintEnabled: false
        }
    },

    setDifficulty(level) {
        if (!this.modes[level]) {
            return false;
        }

        this.current = level;
        return true;
    },

    getCurrentDifficulty() {
        return this.modes[this.current];
    },

    getAllDifficulties() {
        return Object.values(this.modes);
    }
};

console.log("Jade Difficulty Module Loaded!");
