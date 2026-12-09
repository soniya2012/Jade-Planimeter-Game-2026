
const PolygonValidator = {

    hasMinimumPoints(points) {
        return Array.isArray(points) && points.length >= 3;
    },

    hasValidCoordinates(points) {
        if (!Array.isArray(points)) return false;

        return points.every(point =>
            point &&
            Number.isFinite(point.x) &&
            Number.isFinite(point.y)
        );
    },

    hasDuplicatePoints(points) {
        if (!Array.isArray(points)) return false;

        const coordinates = points.map(
            point => `${point.x},${point.y}`
        );

        return new Set(coordinates).size !== coordinates.length;
    },

    validate(points) {
        if (!this.hasMinimumPoints(points)) {
            return {
                valid: false,
                message: "A polygon needs at least 3 points."
            };
        }

        if (!this.hasValidCoordinates(points)) {
            return {
                valid: false,
                message: "Invalid coordinate values."
            };
        }

        if (this.hasDuplicatePoints(points)) {
            return {
                valid: false,
                message: "Duplicate points detected."
            };
        }

        return {
            valid: true,
            message: "Polygon validation successful!"
        };
    }
};

console.log("Polygon Validator Loaded");
