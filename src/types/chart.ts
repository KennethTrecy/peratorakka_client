import type { PieArcDatum } from "d3-shape"
import type { AcceptableConstellationKind, Constellation } from "+/rest"
import type { AcceptableNumericalToolKind } from "+/entity"

import type { NUMBER_NUMERICAL_TOOL_KIND, PIE_NUMERICAL_TOOL_KIND } from "#/entity"

export interface RawDataPoint {
	numericalValue: number
	displayValue: string
}

export interface LabeledDataPoint extends RawDataPoint {
	label: string
}

export interface Pie {
	sum: number
	slices: LabeledDataPoint[]
}

export interface Line {
	name: string
	points: LabeledDataPoint[]
}

interface CommonChartVariant<T extends AcceptableNumericalToolKind> {
	variant: T
}

export interface NumericalChartVariant
extends CommonChartVariant<typeof NUMBER_NUMERICAL_TOOL_KIND> {
	timeTags: string[]
	constellations: Constellation[]
}

export interface PieChartVariant extends CommonChartVariant<typeof PIE_NUMERICAL_TOOL_KIND> {
	kind: AcceptableConstellationKind
	colors: Record<string, string>
	pies: Pie[]
}

export type ReactableSlice = PieArcDatum<LabeledDataPoint>

export type Extent = [ number, number ]

export interface LineChartExtent {
	horizontal: Extent
	vertical: Extent
}

export interface ArcGeometry {
	innerRadius: number
	outerRadius: number
	hoverRadius: number
}

export interface LineRun {
	color: string
	path: string
}

export interface LegendRow {
	label: string
	value: string
	color: string
}

export interface PlotGeometry {
	x: (index: number) => number
	y: (value: number) => number
}
