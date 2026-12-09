
const JadeDateUtils = {

    getCurrentDate() {
        return new Date().toLocaleDateString();
    },

    getCurrentTime() {
        return new Date().toLocaleTimeString();
    },

    formatDate(date) {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    },

    getTimestamp() {
        return Date.now();
    },

    getElapsedTime(startTime) {
        if (!Number.isFinite(startTime)) return 0;

        return Math.max(
            0,
            Math.floor((Date.now() - startTime) / 1000)
        );
    },

    formatDuration(seconds) {
        if (!Number.isFinite(seconds) || seconds < 0) {
            return "00:00";
        }

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
    }
};

console.log("Jade Date Utilities Loaded!");
