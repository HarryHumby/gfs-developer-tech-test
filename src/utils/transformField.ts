export const transformField = (value: string, transform: string): any => {
    switch (transform) {
        case "RemoveUnits":
            return parseFloat(value.replace(/[^\d.-]/g, ''));
        case "parseInt":
            return parseInt(value, 10);
        case "LbsToKgs":
            const lbs = parseFloat(value.replace(/[^\d.-]/g, ''));
            const kgs = lbs * 0.453592;
            return parseFloat(kgs.toFixed(2));
        default:
            console.error(`Unknown transform: ${transform}`);
            throw new Error(`Unknown transform: ${transform}`);
    }
}
