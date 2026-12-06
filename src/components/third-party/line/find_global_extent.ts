import type { Extent } from "+/chart"

import { extent } from "d3-array"

import { log10 } from "chart.js/helpers"

export default function findGlobalExtent(values: number[]): Extent {
	const finiteValues = values.filter(Number.isFinite)
	const foundExtent = extent(finiteValues)

	if (foundExtent[0] === undefined || foundExtent[1] === undefined) {
		return [ 0, 1 ]
	}

	const [ localMinimum, localMaximum ] = foundExtent
	// The step follows the size of the largest value. A zero maximum would turn
	// it into zero, while the sign of a negative maximum would turn it into NaN.
	const multiplier = localMaximum === 0
		? 1
		: 10 ** Math.floor(log10(Math.abs(localMaximum))) / 5
	const globalMinimum = Math.floor(localMinimum/multiplier) * multiplier
	const globalMaximum = Math.ceil(localMaximum/multiplier) * multiplier

	return [ globalMinimum, globalMaximum ]
}
