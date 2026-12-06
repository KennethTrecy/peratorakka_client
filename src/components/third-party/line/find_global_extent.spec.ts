import { describe, it, expect } from "vitest"

import topicFunction from "./find_global_extent"

/**
 * Builds the largest value a fixed number of digits after the comma can hold.
 *
 * @param values Boundary values of every magnitude.
 * @param width Number of digits the farther value is written with.
 * @returns Further value of the boundary.
 */
function makeFarther(values: number[], width: number): number {
	const farther = values.reduce(
		(farthest, value) => (Math.abs(value) > Math.abs(farthest) ? value : farthest)
	)

	return Number(farther.toFixed(width))
}

describe("Find global extent function behavior", () => {
	it("can leave a single value without room to move", () => {
		expect(topicFunction([ 34 ])).toEqual([ 34, 34 ])
	})

	it("can mark the own range of every value", () => {
		const values = Array.from({ "length": 50 }, (_, i) => 0.3 + i * 0.01)

		expect(topicFunction(values)).toEqual([ 0.3, 0.8 ])
	})

	it("can round a boundary within one decade to its own edges", () => {
		expect(topicFunction([ 1, 7 ])).toEqual([ 1, 7 ])
	})

	it("can mark values apart by a decade", () => {
		expect(topicFunction([ 0.3, 15 ])).toEqual([ 0, 16 ])
	})

	it("can mark values apart by more than a decade", () => {
		expect(topicFunction([ 0.3, 140 ])).toEqual([ 0, 140 ])
	})

	it("can mark values apart by more than a century", () => {
		expect(topicFunction([ 0.3, 1400 ])).toEqual([ 0, 1400 ])
	})

	it("can mark big values in steps of ten", () => {
		expect(topicFunction([ 100, 150 ])).toEqual([ 100, 160 ])
	})

	it("can reach past the largest value of the boundary", () => {
		const extent = topicFunction([ 0.3, 1400.5 ])
		const farther = makeFarther([ 0.3, 1400.5 ], 3)

		expect(extent[0]).toBeLessThanOrEqual(0.3)
		expect(extent[1]).toBeGreaterThanOrEqual(farther)
	})

	it("can reach past the smallest value of the boundary", () => {
		const extent = topicFunction([ 0.15, 0.4 ])
		const farther = makeFarther([ 0.15, 0.4 ], 2)

		expect(extent[0]).toBeLessThanOrEqual(farther)
		expect(extent[1]).toBeGreaterThanOrEqual(0.4)
	})

	it("can mark a lone zero", () => {
		expect(topicFunction([ 0 ])).toEqual([ 0, 0 ])
	})

	it("can keep the zero of every corner free of infinities", () => {
		expect(topicFunction([ 0, 0 ])).toEqual([ 0, 0 ])
	})

	it("can mark a boundary that ends at zero", () => {
		expect(topicFunction([ -3, 0 ])).toEqual([ -3, 0 ])
	})

	it("can leave a non finite value out", () => {
		expect(topicFunction([ NaN, Infinity, -Infinity, 1, 7 ])).toEqual([ 1, 7 ])
	})

	it("can leave every value when all of them are non finite", () => {
		expect(topicFunction([ NaN, Infinity, -Infinity ])).toEqual([ 0, 1 ])
	})

	it("can give a boundary without values", () => {
		expect(topicFunction([])).toEqual([ 0, 1 ])
	})

	// Regression: the step came from the sign of the largest value, so a maximum
	// below zero turned the whole boundary into NaN.
	it("can mark a boundary anywhere below zero", () => {
		expect(topicFunction([ -9, -4 ])).toEqual([ -9, -4 ])
	})
})