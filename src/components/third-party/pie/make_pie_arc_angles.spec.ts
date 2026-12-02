import { describe, it, expect } from "vitest"

import type { LabeledDataPoint } from "+/chart"

import topicFunction from "./make_pie_arc_angles"

function makeSlices(amounts: number[], labels: string[]): LabeledDataPoint[] {
	return amounts.map((numericalValue, i) => ({
		"label": labels[i] ?? "",
		numericalValue,
		"displayValue": String(numericalValue)
	}))
}

function allFinite(values: number[]): boolean {
	return values.every(Number.isFinite)
}

function flatten(angles: ReturnType<typeof topicFunction>): number[] {
	return angles.flatMap(angle => [ angle.startAngle, angle.endAngle ])
}

describe("Make pie arc angles function behavior", () => {
	it("can cover the whole circle", () => {
		const angles = topicFunction(makeSlices([ 3, 1 ], [ "A", "B" ]))
		const covered = angles.reduce((sum, angle) => sum + angle.endAngle - angle.startAngle, 0)

		expect(covered).toBeCloseTo(2 * Math.PI)
	})

	it("can keep the order of the slices", () => {
		const angles = topicFunction(makeSlices([ 3, 1 ], [ "A", "B" ]))

		expect(angles.map(angle => angle.data.label)).toEqual([ "A", "B" ])
	})

	it("can give more angle to a bigger slice", () => {
		const angles = topicFunction(makeSlices([ 3, 1 ], [ "A", "B" ]))
		const firstSpread = angles[0].endAngle - angles[0].startAngle
		const secondSpread = angles[1].endAngle - angles[1].startAngle

		expect(firstSpread).toBeGreaterThan(secondSpread)
	})

	it("can give a single slice the whole circle", () => {
		const angles = topicFunction(makeSlices([ 5 ], [ "A" ]))

		expect(angles).toHaveLength(1)
		expect(allFinite(flatten(angles))).toBe(true)
	})

	it("can give no angle to an empty series", () => {
		expect(topicFunction(makeSlices([], []))).toEqual([])
	})

	it("can keep the angles finite when every amount is zero", () => {
		expect(allFinite(flatten(topicFunction(makeSlices([ 0, 0 ], [ "A", "B" ]))))).toBe(true)
	})

	it("can keep the angles finite when an amount is not a number", () => {
		const angles = topicFunction(makeSlices([ NaN, 5 ], [ "A", "B" ]))

		expect(allFinite(flatten(angles))).toBe(true)
		expect(angles[1].endAngle).toBeCloseTo(2 * Math.PI, 2)
	})

	it("can keep the angles finite when an amount is infinite", () => {
		expect(allFinite(flatten(topicFunction(makeSlices([ Infinity, 5 ], [ "A", "B" ]))))).toBe(true)
	})

	it("can cope with a slice without hover text", () => {
		const slices = makeSlices([ 5 ], [ "A" ])

		expect(slices[0]).not.toHaveProperty("hoverText")
		expect(allFinite(topicFunction(slices).map(angle => angle.endAngle))).toBe(true)
	})
})
