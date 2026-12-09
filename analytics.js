
const JadeAnalytics = {
    events: [],

    trackEvent(eventName, details = {}) {
        if (typeof eventName !== "string" || !eventName.trim()) {
            return false;
        }

        this.events.push({
            event: eventName,
            details: details,
            timestamp: new Date().toISOString()
        });

        return true;
    },

    getEventCount() {
        return this.events.length;
    },

    getEvents() {
        return [...this.events];
    },

    getEventsByType(eventName) {
        return this.events.filter(
            item => item.event === eventName
        );
    },

    clearEvents() {
        this.events = [];
    }
};

console.log("Jade Analytics Loaded!");
