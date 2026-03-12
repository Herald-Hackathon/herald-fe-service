export function generateSliderMarks(
	min: number = 1,
	max: number = 100,
	step: number,
	markCount: number = 5,
): number[] {
	if (markCount < 2) return [min];

	const marks: number[] = [];
	const range = max - min;
	const interval = range / (markCount - 1);

	const roundToStep = (value: number) => {
		return Number((Math.round(value / step) * step).toFixed(10)); // Round to nearest step and fix floating point issues
	};

	for (let i = 0; i < markCount; i++) {
		marks.push(roundToStep(min + i * interval));
	}

	marks[marks.length - 1] = max; // Ensure the last mark is exactly max

	const marksSet = new Set(marks);

	return [...marksSet]; // Remove duplicates
}
