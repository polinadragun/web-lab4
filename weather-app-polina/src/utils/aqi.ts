export function getAqiInfo(aqi: number) {
    if (aqi <= 1)
        return { label: "Good", color: "#4CAF50" };
    if (aqi === 2)
        return { label: "Fair", color: "#8BC34A" };
    if (aqi === 3)
        return { label: "Moderate", color: "#FFC107" };
    if (aqi === 4)
        return { label: "Poor", color: "#FF9800" };
    return { label: "Very Poor", color: "#F44336" };
}
