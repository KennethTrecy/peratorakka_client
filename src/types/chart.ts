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
