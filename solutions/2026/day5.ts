import { readInputFile } from "#/utilities/general";

const buttons = readInputFile(2026, 5)
	.trim()
	.replaceAll("[", "")
	.replaceAll("]", "")
	.split(" ");

const convertBase = (n: number, base: number): number => {
	if (base < 2 || base > 10) {
		throw Error("Unexpected base.");
	}
	const maxDigit = Math.ceil(Math.log(n) / Math.log(base));
	let remainder = n;
	let newN = 0;
	for (let digit = maxDigit; digit >= 0; digit--) {
		const digitValue = Math.pow(base, digit);
		const dividend = Math.floor(remainder / digitValue);
		newN = newN * 10 + dividend;
		remainder -= digitValue * dividend;
	}
	return newN;
};

const permutations = (options: string[], size: number): string[][] => {
	if (size === 1) {
		return options.map((opt) => [opt]);
	}
	const subPerms = permutations(options, size - 1);
	return options.flatMap((option) =>
		subPerms.map((perm) => [option, ...perm])
	);
};

const calculateValue = (buttonPresses: string[]): number => {
	let result = 0;

	buttonPresses.forEach((button) => {
		let newResult = 0;
		if (button === "oct") {
			newResult = convertBase(result, 8);
		} else if (button === "bksp") {
			newResult = Math.floor(result / 10);
		} else if (button.startsWith("*")) {
			newResult = result * Number(button.substring(1));
		} else if (button.startsWith("/")) {
			newResult = Math.floor(result / Number(button.substring(1)));
		} else if (button.includes("->")) {
			const tokens = button.split("->");
			newResult = Number(`${result}`.replaceAll(tokens[0], tokens[1]));
		} else {
			newResult = result * 10 + Number(button);
		}

		if (newResult < 10_000) {
			result = newResult;
		}
	});

	return result;
};

const seenValues = new Set<number>([0]);

for (let buttonPresses = 1; buttonPresses <= 3; buttonPresses++) {
	permutations(buttons, buttonPresses).forEach((perm) =>
		seenValues.add(calculateValue(perm))
	);
}

console.log(
	"Part 1: ",
	[...seenValues].reduce((sum, value) => sum + value, 0)
);
