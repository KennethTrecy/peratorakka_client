import type { Extent, Line, LineChartExtent } from "+/chart"

import {
	LINE_HORIZONTAL_ALLOWANCE_RATIO,
	LINE_VERTICAL_ALLOWANCE_RATIO
} from "#/chart"

import { findGlobalExtent } from "!/index"

function makeValueExtent(
	values: number[],
	maxSpan: number,
	maxPadding: number,
	allowanceRatio: number
): Extent {
	const [ globalMinimum, globalMaximum ] = findGlobalExtent(values)

	const span = globalMaximum - globalMinimum
	const paddedSpan = span === 0 ? Math.max(Math.abs(globalMaximum), maxSpan) : span
	const padding = Math.max(paddedSpan * allowanceRatio, maxPadding)

	return [ globalMinimum - padding, globalMaximum + padding ]
}

export default function makeChartExtent(groups: Line[], timeTags: string[]): LineChartExtent {
	const values = groups.flatMap(group => group.points.map(point => point.numericalValue))

	return {
		"horizontal": makeValueExtent(
			[ 0, timeTags.length - 1],
			0,
			0.25,
			LINE_HORIZONTAL_ALLOWANCE_RATIO
		),
		"vertical": makeValueExtent(values, 1, 0, LINE_VERTICAL_ALLOWANCE_RATIO)
	}
}
