import type { Extent, Line, LineRun, PlotGeometry } from "+/chart"

import { line, curveCatmullRom } from "d3-shape"

function drawRun(points: Extent[], geometry: PlotGeometry): string {
	return line<Extent>()
		.x(point => geometry.x(point[0]))
		.y(point => geometry.y(point[1]))
		// A slightly smooth curve rather than clipped corners.
		.curve(curveCatmullRom)(points) ?? ""
}

export default function makeLineRuns(
	lines: Line[],
	colors: Record<string, string>,
	geometry: PlotGeometry
): LineRun[] {
	const runs: LineRun[] = []
	let lineName: string = ""
	let currentPoints: Extent[] = []

	function closeRun(): void {
		if (currentPoints.length === 0) {
			return
		}

		runs.push({
			"color": colors[lineName],
			"path": drawRun(currentPoints, geometry)
		})

		currentPoints = []
	}

	for (const line of lines) {
		lineName = line.name

		let i = 0;
		for (const point of line.points) {
			if (Number.isFinite(point.numericalValue)) {
				currentPoints.push([ i, point.numericalValue ])
			} else {
				closeRun()
			}

			i++
		}
		closeRun()
	}
	closeRun()

	return runs
}
