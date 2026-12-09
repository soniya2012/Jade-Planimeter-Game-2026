
const JADE_GAME_CONFIG = {
    gameName: "Jade Planimeter Game 2026",

    totalLevels: 5,

    settings: {
        soundEnabled: true,
        showGrid: true,
        showCoordinates: true,
        showTimer: true
    },

    scoring: {
        perfectScore: 100,
        goodScore: 75,
        averageScore: 50
    },

    levels: [
        { id: 1, name: "Beginner", difficulty: "Easy" },
        { id: 2, name: "Explorer", difficulty: "Easy" },
        { id: 3, name: "Thinker", difficulty: "Medium" },
        { id: 4, name: "Expert", difficulty: "Hard" },
        { id: 5, name: "Master", difficulty: "Hard" }
    ]
};

console.log("Jade Game Configuration Loaded");



