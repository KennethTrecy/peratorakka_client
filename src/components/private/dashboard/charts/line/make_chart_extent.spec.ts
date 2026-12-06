import { describe, it, expect } from "vitest"

import topicFunction from "./make_chart_extent"

import type { Line } from "+/chart"

function makeSeries(amounts: number[][], labels: string[] = []): Line[] {
	return amounts.map((values, i) => ({
		"name": `Series ${i}`,
		"points": values.map((numericalValue, j) => ({
			"label": labels[j] ?? String(j),
			numericalValue,
			"displayValue": String(numericalValue)
		}))
	}))
}

function makeTimeTags(count: number): string[] {
	return Array.from({ "length": count }, (_, i) => String(i))
}

describe("Make chart extent function behavior", () => {
	it("can cover the amounts of every series", () => {
		const extent = topicFunction(makeSeries([ [ -4, 0 ], [ 1, 9 ] ]), makeTimeTags(2))

		expect(extent.vertical[0]).toBeLessThan(-4)
		expect(extent.vertical[1]).toBeGreaterThan(9)
	})

	it("can cover the time tags of every series", () => {
		const extent = topicFunction(makeSeries([ [ 1, 2, 3 ] ]), makeTimeTags(3))

		expect(extent.horizontal[0]).toBeLessThan(0)
		expect(extent.horizontal[1]).toBeGreaterThan(2)
	})

	it("can center a flat series", () => {
		const extent = topicFunction(makeSeries([ [ 5, 5 ] ]), makeTimeTags(2))
		const middle = (extent.vertical[0] + extent.vertical[1]) / 2

		expect(middle).toBeCloseTo(5)
	})

	it("can spread the sides of a single time tag", () => {
		const extent = topicFunction(makeSeries([ [ 1 ] ]), makeTimeTags(1))

		expect(extent.horizontal[1]).toBeGreaterThan(extent.horizontal[0])
	})

	it("can give a box without series", () => {
		const extent = topicFunction([], [])

		expect(extent.horizontal[1]).toBeGreaterThan(extent.horizontal[0])
		expect(extent.vertical[1]).toBeGreaterThan(extent.vertical[0])
	})

	it("can leave a non finite amount out", () => {
		const extent = topicFunction(makeSeries([ [ NaN, 2 ] ]), makeTimeTags(2))

		expect(extent.vertical[1]).toBeGreaterThan(2)
		expect(Number.isFinite(extent.vertical[0])).toBe(true)
	})

	it("can keep every amount when all of them are non finite", () => {
		const extent = topicFunction(makeSeries([ [ NaN ] ]), makeTimeTags(1))

		expect(extent.vertical[1]).toBeGreaterThan(extent.vertical[0])
	})
})
