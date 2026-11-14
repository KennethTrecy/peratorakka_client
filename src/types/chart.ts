import type { PieArcDatum } from "d3-shape"
import type { AcceptableConstellationKind, Constellation } from "+/rest"

export interface PieSlice {
	label: string
	numericalValue: number
	displayValue: string
}

export interface Pie {
	sum: number
	slices: PieSlice[]
}

interface CommonChartVariant<T extends string> {
	variant: T
}

export interface NumericalChartVariant extends CommonChartVariant<"number"> {
	timeTags: string[]
	constellations: Constellation[]
}

export interface PieChartVariant extends CommonChartVariant<"pie"> {
	kind: AcceptableConstellationKind
	colors: Record<string, string>
	pies: Pie[]
}

export type ReactableSlice = PieArcDatum<PieSlice>

export interface ArcGeometry {
	innerRadius: number
	outerRadius: number
	hoverRadius: number
}

export interface LegendRow {
	label: string
	value: string
	color: string
}
