import { readInputFile } from "#/utilities/general";

const data = readInputFile(2026, 8)
	.split("\n")
	.map((row) => row.substring(row.indexOf(":") + 2));
const initialSeed = data[0];
const wordStartIndex = +data[1];
const wordLength = +data[2];

let lastSeed = initialSeed.split("");
for (let i = 0; lastSeed.length < wordStartIndex + wordLength; i++) {
	lastSeed.push(...lastSeed.slice(i, i + i + 1).reverse());
}

console.log(
	"Part 1: ",
	lastSeed.slice(wordStartIndex - 1, wordStartIndex + wordLength - 1).join("")
);

const partTwoWordStartIndex = 100_000_000_000_000 + wordStartIndex;

const maxIterations = Math.ceil(
	(Math.sqrt(
		1 + 4 * (2 * (partTwoWordStartIndex + wordLength - initialSeed.length))
	) -
		1) /
		2
);

const prefix = [initialSeed.charAt(0)];
const middle = initialSeed.substring(1).split("");
let i = 0;
for (; middle.length / 2 + prefix.length < maxIterations; i++) {
	console.log(
		(((middle.length / 2 + prefix.length) / maxIterations) * 100).toFixed(
			2
		) + "%"
	);
	middle.push(...prefix.slice(0, prefix.length).reverse());
	prefix.shift();
	prefix.push(...middle.splice(0, 2));
}

const suffix = prefix
	.concat(middle)
	.slice(maxIterations - i - 1, 2 * maxIterations - i - 1)
	.reverse()
	.join("");
const fullLength =
	initialSeed.length + (maxIterations * (maxIterations + 1)) / 2;

const relativeStartIndex =
	partTwoWordStartIndex - 1 - fullLength + suffix.length;
if (
	relativeStartIndex < 0 ||
	relativeStartIndex + wordLength + 1 > suffix.length
) {
	throw Error("suffix not large enough");
}

console.log(
	"Part 2: ",
	suffix.substring(relativeStartIndex, relativeStartIndex + wordLength)
);
