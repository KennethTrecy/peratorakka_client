import { describe, it, expect } from "vitest"

import topicFunction from "./identify_colors"

const topicOfFirst = topicFunction([ "A" ])[0]
const topicOfSecond = topicFunction([ "A", "B" ])[1]

describe("Identify colors function behavior", () => {
	it("can give a color to each name", () => {
		const colors = topicFunction([ "A", "B", "C" ])

		expect(colors).toHaveLength(3)
		expect(colors.every(color => /^rgba?\(/.test(color))).toBe(true)
	})

	it("can give distinct colors to different names", () => {
		expect(topicOfFirst).not.toBe(topicOfSecond)
	})

	// In label mode colors are handed out per distinct name, so a name repeats
	// its color, while the colors follow the order in which names first appear.
	it("can keep the color of a name across a list", () => {
		expect(topicFunction([ "A", "A", "B" ])).toEqual([ topicOfFirst, topicOfFirst, topicOfSecond ])
	})

	it("can hand the colors out in the order of the first appearance", () => {
		expect(topicFunction([ "B", "A" ])).toEqual([ topicOfFirst, topicOfSecond ])
	})

	it("can give the same color to names sharing a spelling", () => {
		const colors = topicFunction([ "A", "A" ])

		expect(colors[0]).toBe(colors[1])
		expect(colors[0]).toBe(topicOfFirst)
	})

	it("can give no color without a name", () => {
		expect(topicFunction([])).toEqual([])
	})
})