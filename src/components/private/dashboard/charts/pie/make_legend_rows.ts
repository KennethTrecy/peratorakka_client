import type { PieSlice, LegendRow } from "+/chart"

export default function makeLegendRows(
	colors: Record<string, string>,
	slices: PieSlice[]
): LegendRow[] {
	if (slices.length === 0) {
		return []
	}

	return slices.map((slice, i) => ({
		"label": slice.label,
		"value": slice.displayValue,
		"color": colors[slice.label]
	}))
}
