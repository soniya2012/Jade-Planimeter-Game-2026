
const JadeGeometry = {

    calculatePolygonArea(points) {
        if (!Array.isArray(points) || points.length < 3) {
            return 0;
        }

        let sum = 0;

        for (let i = 0; i < points.length; i++) {
            const next = (i + 1) % points.length;

            sum +=
                points[i].x * points[next].y -
                points[next].x * points[i].y;
        }

        return Math.abs(sum) / 2;
    },

    calculateCentroid(points) {
        if (!Array.isArray(points) || points.length === 0) {
            return null;
        }

        const total = points.reduce(
            (result, point) => ({
                x: result.x + point.x,
                y: result.y + point.y
            }),
            { x: 0, y: 0 }
        );

        return {
            x: total.x / points.length,
            y: total.y / points.length
        };
    },

    getBoundingBox(points) {
        if (!Array.isArray(points) || points.length === 0) {
            return null;
        }

        const xs = points.map(point => point.x);
        const ys = points.map(point => point.y);

        return {
            minX: Math.min(...xs),
            maxX: Math.max(...xs),
            minY: Math.min(...ys),
            maxY: Math.max(...ys)
        };
    }
};

console.log("Jade Geometry Module Loaded!");
