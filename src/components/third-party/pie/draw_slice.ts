import type { PieArcDatum } from "d3-shape"
import type { Selection } from "d3-selection"
import "d3-transition"

import { HOVER_TRANSITION_DURATION } from "#/chart"

import type { ArcGeometry, LabeledDataPoint, ReactableSlice } from "+/chart"

import makeArcPath from "!/pie/make_arc_path"

export default function drawSlice(
	selection: Selection<SVGPathElement, PieArcDatum<LabeledDataPoint>, null, undefined>,
	transitionGeometry: ArcGeometry,
	hoveredKey: string|null,
	slice: ReactableSlice
): void {
	const path = makeArcPath(transitionGeometry, hoveredKey)(slice) ?? ""

	selection
		.interrupt()
		.transition()
		.duration(HOVER_TRANSITION_DURATION)
		.attr("d", path)
}
