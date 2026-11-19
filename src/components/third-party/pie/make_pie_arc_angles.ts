import { pie } from "d3-shape"

import { SLICE_PADDING_ANGLE } from "#/chart"

import type { LabeledDataPoint, ReactableSlice } from "+/chart"

export default function makePieArcAngles(slices: LabeledDataPoint[]): ReactableSlice[] {
	return pie<LabeledDataPoint>()
		// A non finite amount would turn every angle into NaN, which makes the whole pie disappear.
		.value(slice => (Number.isFinite(slice.numericalValue) ? slice.numericalValue : 0))
		.sort(null)
		.startAngle(0)
		.padAngle(SLICE_PADDING_ANGLE)(slices)
}
