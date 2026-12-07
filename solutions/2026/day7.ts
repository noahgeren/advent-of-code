import { readInputFile } from "#/utilities/general";
import { Vector2d } from "#/utilities/matrix";

const locationInstructions = readInputFile(2026, 7)
	.split("\n")
	.map((row) => row.trim())
	.filter((row) => row)
	.map((row) => row.split(" is "))
	.reduce(
		(instructions, row) => ({
			...instructions,
			[row[0]]: row[1]
		}),
		{} as Record<string, string>
	);

const locationCoords: Partial<Record<string, Vector2d>> = {};

const findLocationCoords = (location: string): Vector2d => {
	if (!locationCoords[location]) {
		const instruction = locationInstructions[location];
		if (instruction.startsWith("at")) {
			// specific location
			const [x, y] = instruction.substring(3).split(",").map(Number);
			locationCoords[location] = { x, y };
		} else if (instruction.startsWith("between")) {
			// midpoint
			const [a, b] = instruction.substring(8).split(" and ");
			const aCoord = findLocationCoords(a);
			const bCoord = findLocationCoords(b);
			locationCoords[location] = {
				x: (aCoord.x + bCoord.x) / 2,
				y: (aCoord.y + bCoord.y) / 2
			};
		} else {
			// offset
			const [xOffset, yOffset] = instruction
				.substring(0, instruction.indexOf(" from"))
				.split(",")
				.map(Number);
			const referencePoint = findLocationCoords(
				instruction.split(" ").pop()!
			);
			locationCoords[location] = {
				x: referencePoint.x + xOffset,
				y: referencePoint.y + yOffset
			};
		}
	}
	return locationCoords[location]!;
};

console.log("Part 1: ", findLocationCoords("SHOVEL"));
