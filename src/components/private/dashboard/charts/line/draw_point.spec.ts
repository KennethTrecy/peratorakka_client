import { describe, it, expect } from "vitest"

import topicFunction from "./draw_point"

import type { LabeledDataPoint } from "+/chart"

import { LINE_POINT_RADIUS } from "#/chart"

function makePoint(value = 4, label = "A"): LabeledDataPoint {
	return {
		label,
		"numericalValue": value,
		"displayValue": String(value)
	}
}

const geometry = {
	"x": (index: number) => index * 10,
	"y": (numericalValue: number) => 100 - numericalValue * 10
}

describe("Draw point function behavior", () => {
	it("can mark a point at its position", () => {
		expect(topicFunction(geometry, null)(2, makePoint())).toContain("M 20 57")
	})

	it("can leave a point without a position out", () => {
		expect(topicFunction(geometry, null)(2, makePoint(NaN))).toBe("")
	})

	it("can close the dot back on itself", () => {
		expect(topicFunction(geometry, null)(2, makePoint())).toContain("Z")
	})

	it("can size the dot with the point radius", () => {
		expect(topicFunction(geometry, null)(2, makePoint())).toContain(`${LINE_POINT_RADIUS} `)
	})

	it("can enlarge the hovered point", () => {
		const path = topicFunction(geometry, [ "A", "4" ])(2, makePoint())

		expect(path).not.toContain(` ${LINE_POINT_RADIUS} `)
	})

	it("can keep the other points small while one is hovered", () => {
		const path = topicFunction(geometry, [ "A", "4" ])(2, makePoint(4, "B"))

		expect(path).toContain(`${LINE_POINT_RADIUS} `)
	})
})
