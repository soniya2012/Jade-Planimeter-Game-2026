
const JadeExport = {
    downloadJSON(data, filename = "jade-game-data.json") {
        const json = JSON.stringify(data, null, 2);

        const blob = new Blob([json], {
            type: "application/json"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = filename;

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    },

    exportProgress(progress) {
        this.downloadJSON(
            progress,
            "jade-game-progress.json"
        );
    },

    exportScores(scores) {
        this.downloadJSON(
            scores,
            "jade-game-scores.json"
        );
    }
};

console.log("Jade Export Module Loaded!");
