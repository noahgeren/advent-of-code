import BigNumber from "bignumber.js";
import { readFileSync } from "node:fs";
import PromptSync from "prompt-sync";

export const prompt = PromptSync();
export const pause = (): boolean => {
	return prompt("press enter to continue: ") === "exit";
};
export const clear = (): void => {
	process.stdout.write("\x1Bc");
};

export const bitwiseXOR = (a: BigNumber, b: BigNumber) => {
	let aBinary = a.toString(2),
		bBinary = b.toString(2);
	if (aBinary.length > bBinary.length) {
		// pad b
		bBinary =
			Array(aBinary.length - bBinary.length)
				.fill("0")
				.join("") + bBinary;
	} else {
		// pad a
		aBinary =
			Array(bBinary.length - aBinary.length)
				.fill("0")
				.join("") + aBinary;
	}
	const xorBinary: number[] = [];
	for (let i = 0; i < aBinary.length; i++) {
		xorBinary.push(+aBinary[i] ^ +bBinary[i]);
	}
	return BigNumber(xorBinary.join(""), 2);
};

export const intersection = <T>(xs?: T[], ys?: T[], ...rest: T[][]): T[] =>
	xs === undefined
		? []
		: ys === undefined
			? xs
			: intersection(
					xs.filter((x) => ys.some((y) => y === x)),
					...rest
				);

export const readInputFile = (year: number, day: number) =>
	readFileSync(`./data/${year}/day${day}.txt`).toString();

export const sumArray = <T extends number[] | BigNumber[]>(
	values: T
): T[number] => {
	if (values.every((value) => typeof value === "number")) {
		return values.reduce<number>((sum, value) => sum + value, 0);
	}
	return values.reduce<BigNumber>(
		(sum, value) => sum.plus(value),
		BigNumber(0)
	);
};

export const multiplyArray = <T extends number[] | BigNumber[]>(
	values: T
): T[number] => {
	if (!values.length) {
		return 0;
	}
	if (values.every((value) => typeof value === "number")) {
		return values.reduce<number>((sum, value) => sum * value, 1);
	}
	return values.reduce<BigNumber>(
		(sum, value) => sum.times(value),
		BigNumber(1)
	);
};

export const gcd = (...values: (number | BigNumber)[]): BigNumber => {
	if (values.length === 1) {
		return BigNumber(values[0]);
	}
	if (values.length === 2) {
		if (BigNumber(values[1]).isZero()) {
			return BigNumber(values[0]);
		}
		return gcd(values[1], BigNumber(values[0]).mod(values[1]));
	}
	return values.reduce<BigNumber>(
		(currentGcd, value) => gcd(currentGcd, value),
		BigNumber(values[0])
	);
};

export const lcm = (...values: (number | BigNumber)[]): BigNumber => {
	if (values.length === 1) {
		return BigNumber(values[0]);
	}
	if (values.length === 2) {
		return BigNumber(values[0])
			.times(values[1])
			.div(gcd(values[0], values[1]));
	}
	return values.reduce<BigNumber>(
		(currentLcm, value) => lcm(currentLcm, value),
		BigNumber(1)
	);
};

export const between = <T extends number | BigNumber>(
	start: T,
	end: T,
	value: T,
	inclusive = true
): boolean => {
	if (BigNumber.isBigNumber(value)) {
		return (
			value.comparedTo(start) >= 0 &&
			value.comparedTo(end) <= 0 &&
			(inclusive || !value.eq(end))
		);
	}
	return value >= start && value <= end && (inclusive || value !== end);
};

// TODO: Update to use string or BigNumber
export const convertBase = (n: number, base: number): number => {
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

// TODO: Make options generic and add boolean parameter for replacement (currently only support "with replacement")
export const permutations = (options: string[], size: number): string[][] => {
	if (size === 1) {
		return options.map((opt) => [opt]);
	}
	const subPerms = permutations(options, size - 1);
	return options.flatMap((option) =>
		subPerms.map((perm) => [option, ...perm])
	);
};
