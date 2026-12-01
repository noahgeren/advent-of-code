import { multiplyArray, readInputFile } from "#/utilities/general";

const data = readInputFile(2026, 1)
	.split("\n")
	.map((line) => +line.trim())
	.filter((line) => !isNaN(line));

const sortedIds = Object.entries(
	data.reduce(
		(freq, id) => ({ ...freq, [id]: (freq[id] || 0) + 1 }),
		{} as Partial<Record<number, number>>
	)
)
	.sort(([, a], [, b]) => (a == null ? 1 : b == null ? -1 : b - a))
	.map(([id]) => +id);

console.log("Part 1: ", multiplyArray(sortedIds.slice(0, 3)));

console.log("Part 2: ", multiplyArray(sortedIds.slice(-3)));
