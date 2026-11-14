import { pie as makeD3Pie } from "d3-shape"

import { SLICE_PADDING_ANGLE } from "#/chart"

import type { PieSlice, ReactableSlice } from "+/chart"

export default function makePieArcAngles(slices: PieSlice[]): ReactableSlice[] {
	return makeD3Pie<PieSlice>()
		.value(slice => slice.numericalValue)
		.sort(null)
		.startAngle(Math.PI * Math.random())
		.padAngle(SLICE_PADDING_ANGLE)(slices)
}
