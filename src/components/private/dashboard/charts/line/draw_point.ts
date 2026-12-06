import type { LabeledDataPoint, PlotGeometry } from "+/chart"

import { LINE_POINT_RADIUS } from "#/chart"

function makePointPath(
	index: number,
	numericalValue: number,
	geometry: PlotGeometry,
	isHovered: boolean
): string {
	const x = geometry.x(index)
	const y = geometry.y(numericalValue)
	const radius = isHovered ? LINE_POINT_RADIUS * 1.6 : LINE_POINT_RADIUS

	// A circle that stays a circle: two half arcs closed back at the top.
	return `M ${x} ${y - radius} a ${radius} ${radius} 0 1 0 0 ${radius * 2} `
		+ `a ${radius} ${radius} 0 1 0 0 -${radius * 2} Z`
}

export default function drawPoint(
	geometry: PlotGeometry,
	hoveredKey: [ string, string ]|null
) {
	return (index: number, point: LabeledDataPoint): string => {
		if (!Number.isFinite(point.numericalValue)) {
			return ""
		}

		return makePointPath(
			index,
			point.numericalValue,
			geometry,
			Array.isArray(hoveredKey)
			&& point.label === hoveredKey[0]
			&& point.displayValue === hoveredKey[1]
		)
	}
}
