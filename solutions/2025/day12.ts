import { sumArray } from "#/utilities/general";
import { readFileSync } from "node:fs";

const data = readFileSync("./data/2025/day12.txt")
	.toString()
	.split("\n\n")
	.map((area) => area.split("\n"));
type Shape = ("#" | ".")[][];
const shapes = data
	.slice(0, 6)
	.map((area) => area.slice(1).map((row) => row.split(""))) as Shape[];
const shapeAreas = shapes.map(
	(shape) => shape.flat().filter((c) => c === "#").length
);
let regions = data[6].map((region) => {
	const [size, wantedShapes] = region.split(": ");
	const [width, height] = size.split("x");
	return {
		width: +width,
		height: +height,
		wantedShapes: wantedShapes.split(" ").map((shapeId) => +shapeId)
	};
});

regions = regions.filter((region) => {
	const totalArea = region.wantedShapes.reduce((area, count, shapeId) => {
		return area + count * shapeAreas[shapeId];
	}, 0);
	return totalArea <= region.width * region.height;
});

let validRegions = [];
regions = regions.filter((region) => {
	if (region.height * region.width >= sumArray(region.wantedShapes) * 9) {
		validRegions.push(region);
		return false;
	}
	return true;
});

console.log("Part 1:", validRegions.length);

// oops didn't need any of this...
// const printShape = (shape: Shape) => {
// 	console.log(shape.map((row) => row.join("")).join("\n") + "\n");
// };

// const rotate = (shape: Shape): Shape => {
// 	const newShape: Shape = [[], [], []];
// 	for (let y = 0; y < 3; y++) {
// 		for (let x = 0; x < 3; x++) {
// 			newShape[x][2 - y] = shape[y][x];
// 		}
// 	}
// 	return newShape;
// };
// const flip = (shape: Shape): Shape => {
// 	return [shape[2], shape[1], shape[0]];
// };

// const shapePermutations = [
// 	...new HashSet<Shape>(
// 		(shape) => shape.flat().join(""),
// 		shapes
// 			.flatMap((shape) => [shape, flip(shape)])
// 			.flatMap((shape) => [
// 				shape,
// 				rotate(shape),
// 				rotate(rotate(shape)),
// 				rotate(rotate(rotate(shape)))
// 			])
// 	)
// ];
