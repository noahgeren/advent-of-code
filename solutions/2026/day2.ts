import { readInputFile } from "#/utilities/general";

type WAYPOINT = "r" | "o" | "y" | "g" | "b" | "v";

const data = readInputFile(2026, 2).trim().split("") as WAYPOINT[];

const waypoints = ["r", "o", "y", "g", "b", "v"];
const waypointIndexes = waypoints.reduce(
	(acc, color, idx) => ({ ...acc, [color]: idx }),
	{} as Record<WAYPOINT, number>
);

const countDistance = (program: WAYPOINT[]) => {
	let index = 0;
	let distance = 0;
	program.forEach((color) => {
		const nextIndex = waypointIndexes[color];
		if (nextIndex > index) {
			distance += nextIndex - index;
		} else {
			distance += nextIndex + waypoints.length - index;
		}
		index = nextIndex;
	});
	return distance;
};

console.log("Part 1: ", countDistance(data));

const getWaypointWeight = (waypoint: WAYPOINT) =>
	waypointIndexes[waypoint] || 10;
const longestProgram = [...data].sort(
	(a, b) => getWaypointWeight(b) - getWaypointWeight(a)
);

console.log("Part 2: ", countDistance(longestProgram));
