import { readInputFile } from "#/utilities/general";

const data = readInputFile(2026, 3)
	.split("\n")
	.map((row) => row.trim().split(""))
	.filter((row) => row.length > 0);

const allCorners: { x: number; y: number }[] = [];

let squares = 0;
for (let y = 0; y < data.length - 1; y++) {
	const previousCorners: number[] = [];
	for (let x = 0; x < data[y].length; x++) {
		if (data[y][x] === ".") {
			continue;
		}

		previousCorners.forEach((cornerX) => {
			const sideLength = x - cornerX;
			if (
				data[y + sideLength]?.[cornerX] === "#" &&
				data[y + sideLength][x] === "#"
			) {
				squares++;
			}
		});
		previousCorners.push(x);
		allCorners.push({ x, y });
	}
}

console.log("Part 1: ", squares);

// Part 2: Rotated squares
let rotatedSquares = 0;
allCorners.forEach((upperLeftCorner) => {
	for (const upperRightCorner of allCorners) {
		const xDiff = upperRightCorner.x - upperLeftCorner.x;
		const yDiff = upperRightCorner.y - upperLeftCorner.y;
		// Check that corner's positions match their names
		if (
			upperRightCorner.x <= upperLeftCorner.x || // must be to the right of the left corner
			upperLeftCorner.y === upperRightCorner.y || // do not double count non-rotated squares
			upperRightCorner.y + xDiff <= upperLeftCorner.y || // Bottom right corner must be below the upper left corner
			upperLeftCorner.y + xDiff < upperRightCorner.y // Bottom left corner must at or be below the upper right corner (at allows for diamond shape)
		) {
			continue;
		}
		// Check corresponding bottom corners
		if (
			data[upperLeftCorner.y + xDiff]?.[upperLeftCorner.x - yDiff] ===
				"#" &&
			data[upperRightCorner.y + xDiff]?.[upperRightCorner.x - yDiff] ===
				"#"
		) {
			rotatedSquares++;
		}
	}
});

console.log("Part 2: ", squares + rotatedSquares);
