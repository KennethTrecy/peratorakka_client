import { describe, it, expect } from "vitest"

import topicFunction from "./make_hover_radius"
import makeRadius from "%/dashboard/charts/pie/make_radius"

describe("Make hover radius function behavior", () => {
	it("can make the hover radius bigger than the resting one", () => {
		expect(topicFunction(100, 100)).toBeGreaterThan(makeRadius(100, 100))
	})

	it("can grow the hover radius above the resting one", () => {
		expect(topicFunction(200, 200)).toBeGreaterThan(makeRadius(200, 200))
	})

	it("can give a bigger hover radius to a bigger box", () => {
		expect(topicFunction(200, 200)).toBeGreaterThan(topicFunction(100, 100))
	})

	it("can give no hover radius to an empty box", () => {
		expect(topicFunction(0, 0)).toBe(0)
	})

	it("can keep the growth in proportion to the resting radius", () => {
		const ratio = topicFunction(100, 100) / makeRadius(100, 100)

		expect(ratio).toBeCloseTo(topicFunction(200, 200) / makeRadius(200, 200))
	})
})
