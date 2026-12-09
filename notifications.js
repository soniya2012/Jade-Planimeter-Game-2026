
const JadeNotifications = {
    show(message, type = "info") {
        const container = document.getElementById("gameNotifications");

        if (!container || typeof message !== "string") {
            return;
        }

        const notification = document.createElement("div");

        notification.className = `game-notification ${type}`;
        notification.textContent = message;
        notification.setAttribute("role", "status");

        container.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    },

    success(message) {
        this.show(message, "success");
    },

    error(message) {
        this.show(message, "error");
    },

    info(message) {
        this.show(message, "info");
    }
};

console.log("Jade Notifications Loaded!");
