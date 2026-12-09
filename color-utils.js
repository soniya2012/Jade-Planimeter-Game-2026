
const JadeColorUtils = {

    hexToRGB(hex) {
        const cleanHex = hex.replace("#", "");

        if (!/^[0-9a-fA-F]{6}$/.test(cleanHex)) {
            return null;
        }

        return {
            r: parseInt(cleanHex.slice(0, 2), 16),
            g: parseInt(cleanHex.slice(2, 4), 16),
            b: parseInt(cleanHex.slice(4, 6), 16)
        };
    },

    rgbToHex(r, g, b) {
        const values = [r, g, b];

        if (!values.every(
            value => Number.isInteger(value) &&
            value >= 0 && value <= 255
        )) {
            return null;
        }

        return "#" + values
            .map(value => value.toString(16).padStart(2, "0"))
            .join("");
    },

    getRandomColor() {
        return "#" + Math.floor(Math.random() * 16777215)
            .toString(16)
            .padStart(6, "0");
    },

    isValidHex(hex) {
        return /^#?[0-9a-fA-F]{6}$/.test(hex);
    }
};

console.log("Jade Color Utilities Loaded!");
