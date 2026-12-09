
const JadeAchievements = {
    achievements: [
        {
            id: "first_level",
            name: "First Step",
            description: "Complete your first level."
        },
        {
            id: "five_levels",
            name: "Geometry Master",
            description: "Complete all five levels."
        },
        {
            id: "perfect_score",
            name: "Perfect Solver",
            description: "Achieve a perfect score."
        },
        {
            id: "polygon_expert",
            name: "Polygon Expert",
            description: "Successfully create a polygon."
        }
    ],

    unlocked: [],

    unlock(id) {
        if (!this.achievements.some(item => item.id === id)) {
            return false;
        }

        if (!this.unlocked.includes(id)) {
            this.unlocked.push(id);
        }

        return true;
    },

    getUnlocked() {
        return this.achievements.filter(item =>
            this.unlocked.includes(item.id)
        );
    },

    getAll() {
        return this.achievements;
    }
};

console.log("Jade Achievements Loaded!");
