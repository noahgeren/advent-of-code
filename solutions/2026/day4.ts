import { readInputFile } from "#/utilities/general";

type Color = "r" | "o" | "y" | "g" | "b" | "v" | "?";

const data = readInputFile(2026, 4)
	.split("\n")
	.map((row) => row.trim().split(""))
	.filter((row) => row.length > 0) as Color[][];

const minimumInstructions = (barcode: Color[]): number => {
	let instructions = 1;
	instructionSearch: for (; instructions <= barcode.length; instructions++) {
		const tokens = barcode.slice(0, instructions);
		for (let i = 0; i < barcode.length; i++) {
			if (barcode[i] === "?") {
				continue;
			} else if (tokens[i % tokens.length] === "?") {
				tokens[i % tokens.length] = barcode[i];
			} else if (barcode[i] !== tokens[i % tokens.length]) {
				continue instructionSearch;
			}
		}
		break;
	}

	return instructions;
};

console.log(
	"Part 1: ",
	data.reduce(
		(totalInstruction, barcode) =>
			totalInstruction + minimumInstructions(barcode),
		0
	)
);

console.log("Part 2: ", minimumInstructions(data.flat()));
