import { scaleLinear } from "d3-scale"

import type { Extent, PlotGeometry } from "+/chart"

export default function makePlotGeometry(
	boxWidth: number,
	boxHeight: number,
	horizontal: Extent,
	vertical: Extent
): PlotGeometry {
	const x = scaleLinear()
		.domain(horizontal)
		.range([0, Math.max(boxWidth, 0)])
	// SVG grows downwards, so the amounts are mapped onto the height upside down.
	const y = scaleLinear()
		.domain(vertical)
		.range([Math.max(boxHeight, 0), 0])

	return {
		"x": (index: number) => (Number.isFinite(index) ? x(index) : 0),
		"y": (value: number) => (Number.isFinite(value) ? y(value) : 0)
	}
}
