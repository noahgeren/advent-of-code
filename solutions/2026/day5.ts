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

const applyButton = (value: number, button: string): number => {
	let newValue = 0;
	if (button === "oct") {
		newValue = convertBase(value, 8);
	} else if (button === "bksp") {
		newValue = Math.floor(value / 10);
	} else if (button.startsWith("*")) {
		newValue = value * Number(button.substring(1));
	} else if (button.startsWith("/")) {
		newValue = Math.floor(value / Number(button.substring(1)));
	} else if (button.includes("->")) {
		const tokens = button.split("->");
		newValue = Number(`${value}`.replaceAll(tokens[0], tokens[1]));
	} else {
		newValue = value * 10 + Number(button);
	}

	if (newValue < 10_000) {
		return newValue;
	}
	return value;
};

const seenValues = new Set<number>([0]);

for (let buttonPresses = 1; buttonPresses <= 3; buttonPresses++) {
	permutations(buttons, buttonPresses).forEach((perm) =>
		seenValues.add(
			perm.reduce((result, button) => applyButton(result, button), 0)
		)
	);
}

console.log(
	"Part 1: ",
	[...seenValues].reduce((sum, value) => sum + value, 0)
);

const frontier = new Set<number>([0]);
seenValues.clear();
while (frontier.size) {
	const values = [...frontier];
	values.forEach((val) => seenValues.add(val));
	frontier.clear();

	for (const value of values) {
		for (const button of buttons) {
			const newValue = applyButton(value, button);
			if (!seenValues.has(newValue)) {
				frontier.add(newValue);
			}
		}
	}
}

console.log(
	"Part 2: ",
	[...seenValues].reduce((sum, value) => sum + value, 0)
);
