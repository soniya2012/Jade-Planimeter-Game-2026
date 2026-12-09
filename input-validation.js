
const JadeInputValidation = {

    validatePlayerName(name) {
        return (
            typeof name === "string" &&
            name.trim().length >= 2 &&
            name.trim().length <= 20
        );
    },

    validateScore(score) {
        return (
            Number.isFinite(score) &&
            score >= 0
        );
    },

    validateLevel(level) {
        return (
            Number.isInteger(level) &&
            level >= 1 &&
            level <= 5
        );
    },

    validateArea(area) {
        return (
            Number.isFinite(area) &&
            area > 0
        );
    },

    validateAll(data) {
        return {
            playerName: this.validatePlayerName(data.playerName),
            score: this.validateScore(data.score),
            level: this.validateLevel(data.level),
            area: this.validateArea(data.area)
        };
    }
};

console.log("Jade Input Validation Loaded!");
