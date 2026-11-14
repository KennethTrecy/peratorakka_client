import { arc as makeD3Arc } from "d3-shape"

import type { ArcGeometry, ReactableSlice } from "+/chart"

export default function makeArcPath(geometry: ArcGeometry, hoveredKey: string|null) {
	return makeD3Arc<ReactableSlice>()
		.innerRadius(geometry.innerRadius)
		.outerRadius(arc => (
			arc.data.label === hoveredKey ? geometry.hoverRadius : geometry.outerRadius
		))
		.cornerRadius(2)
}
