
const JadeFeedback = {
    entries: [],

    submitFeedback(name, rating, message) {
        if (
            !Number.isInteger(rating) ||
            rating < 1 ||
            rating > 5 ||
            typeof message !== "string" ||
            !message.trim()
        ) {
            return false;
        }

        const feedback = {
            name: String(name || "Anonymous").trim(),
            rating: rating,
            message: message.trim(),
            date: new Date().toISOString()
        };

        this.entries.push(feedback);
        return true;
    },

    getFeedback() {
        return [...this.entries];
    },

    getAverageRating() {
        if (this.entries.length === 0) return 0;

        const total = this.entries.reduce(
            (sum, item) => sum + item.rating, 0
        );

        return Number((total / this.entries.length).toFixed(1));
    },

    clearFeedback() {
        this.entries = [];
    }
};

console.log("Jade Feedback Module Loaded!");
