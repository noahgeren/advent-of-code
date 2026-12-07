import { readInputFile } from "#/utilities/general";
import {
	Direction,
	flipMatrix,
	getCellValue,
	getNextDirection,
	getOppositeDirection,
	moveDirection,
	rotateMatrix,
	Vector2d
} from "#/utilities/matrix";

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
let outerSquares: (typeof innerGrid)[] = [];
while (Object.keys(innerGrid).length > 1) {
	const newInnerKeys = Object.keys(innerGrid)
		.filter((key) => innerGrid[+key].length === 4)
		.map(Number);
	outerSquares.push(
		Object.entries(innerGrid).reduce(
			(square, [key, values]) => {
				if (values.length < 4) {
					square[+key] = [...values];
				}
				return square;
			},
			{} as typeof innerGrid
		)
	);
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

const fullGrid: number[][] = Array.from({
	length: outerSquares.length * 2 + 1
}).map(() => Array.from({ length: outerSquares.length * 2 + 1 }).map(() => 0));

fullGrid[outerSquares.length][outerSquares.length] = +Object.keys(innerGrid)[0];

let coord: Vector2d<number> = {
	x: outerSquares.length - 1,
	y: outerSquares.length - 1
};
let direction = Direction.UP;
while (outerSquares.length) {
	const currentOuterSquare = outerSquares.pop()!;
	while (Object.keys(currentOuterSquare).length) {
		const nextDirection = getNextDirection(direction);
		const innerValue = getCellValue(coord, fullGrid, nextDirection);
		const previousValue = getCellValue(
			coord,
			fullGrid,
			getOppositeDirection(direction)
		);
		const isCorner = !innerValue;
		let value: number | undefined = undefined;
		if (Object.keys(currentOuterSquare).length === 1) {
			value = +Object.keys(currentOuterSquare)[0];
		} else if (isCorner) {
			// Corner
			const innerCorner = getCellValue(
				moveDirection(coord, nextDirection),
				fullGrid,
				getNextDirection(nextDirection)
			);
			value = Object.keys(currentOuterSquare)
				.map(Number)
				.find((val) => {
					// Corner and adjacent cells are connected to inner corner
					return (
						currentOuterSquare[val].length === 2 &&
						innerCorner &&
						currentOuterSquare[val].some((nextVal) =>
							currentOuterSquare[nextVal]?.includes(innerCorner)
						) &&
						(!previousValue ||
							currentOuterSquare[val].includes(previousValue))
					);
				});
		} else {
			// Edge
			const nextInnerValue = getCellValue(
				moveDirection(coord, direction),
				fullGrid,
				nextDirection
			);
			value = Object.keys(currentOuterSquare)
				.map(Number)
				.find((val) => {
					return (
						currentOuterSquare[val].length === 3 &&
						currentOuterSquare[val].includes(innerValue) &&
						(!nextInnerValue ||
							currentOuterSquare[val].some((nextVal) =>
								currentOuterSquare[nextVal]?.includes(
									nextInnerValue
								)
							)) &&
						(!previousValue ||
							currentOuterSquare[val].includes(previousValue))
					);
				});
		}

		if (!value) {
			throw new Error("Couldn't find a value");
		}

		fullGrid[coord.y][coord.x] = value;
		if (isCorner) {
			direction = nextDirection;
		}
		coord = moveDirection(coord, direction);
		delete currentOuterSquare[value];
	}
	coord = { x: coord.x - 1, y: coord.y - 1 };
}

const confirmedPoints = {
	1: { x: 47, y: 30 },
	2: { x: 29, y: 59 },
	3: { x: 56, y: 35 }
};

const findCoords = (grid: number[][], value: number): Vector2d | undefined => {
	const points: Record<number, Vector2d> = {};
	for (let y = 0; y < grid.length; y++) {
		for (let x = 0; x < grid[y].length; x++) {
			if (grid[y][x] < 4 || grid[y][x] === value) {
				points[grid[y][x]] = { x, y };
			}
		}
	}
	const xDiff = points[1].x - confirmedPoints[1].x;
	const yDiff = points[1].y - confirmedPoints[1].y;
	if (
		points[2].x - confirmedPoints[2].x === xDiff &&
		points[2].y - confirmedPoints[2].y === yDiff &&
		points[3].x - confirmedPoints[3].x === xDiff &&
		points[3].y - confirmedPoints[3].y === yDiff
	) {
		return { x: points[value].x - xDiff, y: points[value].y - yDiff };
	}
	return undefined;
};

let newGrid = fullGrid;
let resultCoords: Vector2d | undefined = undefined;
for (let i = 0; i < 8 && !resultCoords; i++) {
	if (i % 2) {
		resultCoords = findCoords(flipMatrix(newGrid), 2026);
	} else {
		resultCoords = findCoords((newGrid = rotateMatrix(newGrid)), 2026);
	}
}
console.log("Part 2: ", resultCoords);
