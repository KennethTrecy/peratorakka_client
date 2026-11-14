import type { Constellation } from "+/rest"

export interface PieSlice {
	label: string
	color: string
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

export type PieChartVariant = CommonChartVariant<"pie"> & Pie
