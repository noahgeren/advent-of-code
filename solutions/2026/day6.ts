import { readInputFile } from "#/utilities/general";

const startGrid = readInputFile(2026, 6)
	.split("\n")
	.filter((row) => row.trim())
	.reduce(
		(grid, row) => {
			const tokens = row.split("-");
			const from = +tokens[0];
			const others = tokens[1].split(",");
			others.forEach((other) => {
				const to = +other;
				grid[from] = [...(grid[from] ?? []), to];
				grid[to] = [...(grid[to] ?? []), from];
			});
			return grid;
		},
		{} as Record<number, number[]>
	);

let innerGrid = startGrid;
while (Object.keys(innerGrid).length > 1) {
	const newInnerKeys = Object.keys(innerGrid)
		.filter((key) => innerGrid[+key].length === 4)
		.map(Number);
	innerGrid = newInnerKeys.reduce(
		(newInnerGrid, newKey) => {
			newInnerGrid[newKey] = innerGrid[newKey].filter((val) =>
				newInnerKeys.includes(val)
			);
			return newInnerGrid;
		},
		{} as typeof innerGrid
	);
}

console.log("Part 1: ", Object.keys(innerGrid)[0]);
