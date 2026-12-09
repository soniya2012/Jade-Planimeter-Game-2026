
const JadeImport = {
    readJSONFile(file) {
        return new Promise((resolve, reject) => {
            if (!file || file.type !== "application/json") {
                reject(new Error("Please select a JSON file."));
                return;
            }

            const reader = new FileReader();

            reader.onload = () => {
                try {
                    const data = JSON.parse(reader.result);
                    resolve(data);
                } catch {
                    reject(new Error("Invalid JSON file."));
                }
            };

            reader.onerror = () => {
                reject(new Error("Unable to read the file."));
            };

            reader.readAsText(file);
        });
    },

    validateGameData(data) {
        return (
            data !== null &&
            typeof data === "object" &&
            !Array.isArray(data)
        );
    }
};

console.log("Jade Import Module Loaded!");
