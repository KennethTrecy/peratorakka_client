import { describe, it, expect } from "vitest"

import topicFunction from "./make_arc_geometry"

import makeRadius from "%/dashboard/charts/pie/make_radius"

/**
 * @param values Values to check.
 * @returns Whether every value is a real number.
 */
function allFinite(values: number[]): boolean {
	return values.every(Number.isFinite)
}

describe("Make arc geometry function behavior", () => {
	it("can keep the radii finite without a hole share", () => {
		const geometry = topicFunction(200, 200, NaN)

		expect(geometry.innerRadius).toBe(0)
		expect(allFinite([ geometry.innerRadius, geometry.outerRadius, geometry.hoverRadius ]))
			.toBe(true)
	})

	it("can cut the hole out of the radius in proportion", () => {
		expect(topicFunction(200, 200, 0.5).innerRadius).toBeCloseTo(makeRadius(200, 200) / 2)
	})

	it("can leave no hole without a share", () => {
		expect(topicFunction(200, 200, 0).innerRadius).toBe(0)
	})

	it("can take the resting radius from the box", () => {
		expect(topicFunction(200, 200, 0).outerRadius).toBeCloseTo(makeRadius(200, 200))
	})

	it("can grow the hover radius above the resting one", () => {
		const geometry = topicFunction(200, 200, 0)

		expect(geometry.hoverRadius).toBeGreaterThan(geometry.outerRadius)
	})

	it("can keep every radius at zero without a measured box", () => {
		const geometry = topicFunction(NaN, NaN, 0.5)

		expect(geometry.innerRadius).toBe(0)
		expect(geometry.outerRadius).toBe(0)
		expect(geometry.hoverRadius).toBe(0)
	})
})
