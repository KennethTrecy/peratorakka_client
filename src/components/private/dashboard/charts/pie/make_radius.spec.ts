import { describe, it, expect } from "vitest"

import topicFunction from "./charts/pie/make_radius"

import { RADIUS_ALLOWANCE_RATIO } from "#/chart"

describe("Make radius function behavior", () => {
	it("can keep the slices inside the box", () => {
		expect(topicFunction(100, 100)).toBeLessThan(50)
	})

	it("can follow the shorter side of the box", () => {
		expect(topicFunction(100, 200)).toBe(topicFunction(100, 100))
	})

	it("can give no radius to an empty box", () => {
		expect(topicFunction(0, 0)).toBe(0)
	})

	it("can give no radius to a box that was never measured", () => {
		expect(topicFunction(NaN, NaN)).toBe(0)
	})

	it("can keep the allowance off the sides", () => {
		expect(topicFunction(100, 100))
			.toBeCloseTo(50 - 50 * RADIUS_ALLOWANCE_RATIO)
	})

	it("can give no radius to a single unmeasured side", () => {
		expect(topicFunction(NaN, 100)).toBe(0)
	})
})
