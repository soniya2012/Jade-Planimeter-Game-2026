
// Jade Planimeter - Utility Functions

function calculateDistance(point1, point2) {
    const dx = point2.x - point1.x;
    const dy = point2.y - point1.y;

    return Math.sqrt(dx * dx + dy * dy);
}

function calculatePolygonPerimeter(points) {
    if (points.length < 2) return 0;

    let perimeter = 0;

    for (let i = 0; i < points.length; i++) {
        const next = (i + 1) % points.length;
        perimeter += calculateDistance(points[i], points[next]);
    }

    return perimeter;
}

function formatCoordinate(value) {
    return Number(value).toFixed(2);
}

function getPolygonPointCount(points) {
    return points.length;
}

function isValidPolygon(points) {
    return Array.isArray(points) && points.length >= 3;
}
