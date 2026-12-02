import { describe, it, expect } from "vitest"

import topicFunction from "./make_legend_rows"

import type { LabeledDataPoint } from "+/chart"

import { LEGEND_VISIBLE_ROW_LIMIT } from "#/chart"

function makePoints(amounts: number[], labels: string[]): LabeledDataPoint[] {
	return amounts.map((numericalValue, i) => ({
		"label": labels[i] ?? "",
		numericalValue,
		"displayValue": String(numericalValue)
	}))
}

function makeColors(labels: string[]): Record<string, string> {
	return labels.reduce((colors, label, i) => ({
		...colors,
		[label]: `color ${i}`
	}), {})
}

describe("Make legend rows function behavior", () => {
	it("can list the rows of the given points", () => {
		const labels = [ "A" ]
		const rows = topicFunction(makeColors(labels), makePoints([ 3 ], labels))

		expect(rows.map(row => row.value)).toEqual([ "3" ])
	})

	it("can list every row instead of stopping at the visible limit", () => {
		const labels = Array.from({ "length": 40 }, (_, i) => String(i))
		const amounts = labels.map(() => 1)
		const points = makePoints(amounts, labels)

		expect(topicFunction(makeColors(labels), points).length)
			.toBeGreaterThan(LEGEND_VISIBLE_ROW_LIMIT)
	})

	it("can give an empty list without points", () => {
		expect(topicFunction({}, [])).toEqual([])
	})

	it("can pair every row with the value of its point", () => {
		const labels = [ "A", "B" ]
		const rows = topicFunction(makeColors(labels), makePoints([ 1, 2 ], labels))

		expect(rows.map(row => row.value)).toEqual([ "1", "2" ])
	})

	it("can name the slices in the order they are drawn", () => {
		const labels = [ "A", "B", "C" ]
		const rows = topicFunction(makeColors(labels), makePoints([ 1, 2, 3 ], labels))

		expect(rows.map(row => row.label)).toEqual([ "A", "B", "C" ])
	})

	it("can give every row the color of its label", () => {
		const labels = [ "A", "B", "C" ]
		const rows = topicFunction(makeColors(labels), makePoints([ 1, 2, 3 ], labels))

		expect(rows.map(row => row.color)).toEqual([ "color 0", "color 1", "color 2" ])
	})
})
