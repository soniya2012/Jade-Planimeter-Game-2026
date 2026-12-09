
const JadeLeaderboard = {
    scores: [],

    addScore(playerName, score) {
        if (
            typeof playerName !== "string" ||
            !playerName.trim() ||
            !Number.isFinite(score) ||
            score < 0
        ) {
            return false;
        }

        this.scores.push({
            player: playerName.trim(),
            score: score,
            date: new Date().toLocaleDateString()
        });

        this.scores.sort((a, b) => b.score - a.score);

        this.scores = this.scores.slice(0, 10);

        return true;
    },

    getTopScores() {
        return this.scores;
    },

    clearScores() {
        this.scores = [];
    }
};

console.log("Jade Leaderboard Loaded!");
