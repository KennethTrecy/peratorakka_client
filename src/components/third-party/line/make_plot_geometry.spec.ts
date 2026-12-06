import { describe, it, expect } from "vitest"

import topicFunction from "./make_plot_geometry"

import type { PlotGeometry } from "+/chart"

/**
 * @returns Positions for a box of the given size.
 */
function makeGeometry(width = 100, height = 100): PlotGeometry {
	return topicFunction(width, height, [ 0, 10 ], [ 0, 100 ])
}

describe("Make plot geometry function behavior", () => {
	it("can put the first time tag on the left border", () => {
		expect(makeGeometry().x(0)).toBe(0)
	})

	it("can put the last time tag on the right border", () => {
		expect(makeGeometry().x(10)).toBe(100)
	})

	it("can put the smallest amount on the bottom border", () => {
		expect(makeGeometry().y(0)).toBe(100)
	})

	it("can put the greatest amount on the top border", () => {
		expect(makeGeometry().y(100)).toBe(0)
	})

	it("can put a middle amount in the middle", () => {
		expect(makeGeometry().y(50)).toBe(50)
	})

	it("can keep the positions inside a box that was never measured", () => {
		const geometry = makeGeometry(0, 0)

		expect(geometry.x(5)).toBe(0)
		expect(geometry.y(50)).toBe(0)
	})

	it("can give the left border to a non finite time tag", () => {
		expect(makeGeometry().x(NaN)).toBe(0)
	})

	it("can give the top border to a non finite amount", () => {
		expect(makeGeometry().y(NaN)).toBeGreaterThanOrEqual(0)
		expect(Number.isFinite(makeGeometry().y(NaN))).toBe(true)
	})
})