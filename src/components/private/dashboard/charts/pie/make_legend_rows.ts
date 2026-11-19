import type { LabeledDataPoint, LegendRow } from "+/chart"

export default function makeLegendRows(
	colors: Record<string, string>,
	points: LabeledDataPoint[]
): LegendRow[] {
	if (points.length === 0) {
		return []
	}

	return points.map(point => ({
		"label": point.label,
		"value": point.displayValue,
		"color": colors[point.label]
	}))
}
