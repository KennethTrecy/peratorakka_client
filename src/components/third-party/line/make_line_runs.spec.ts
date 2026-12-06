import { describe, it, expect } from "vitest"

import topicFunction from "./make_line_runs"

import type { Line } from "+/chart"

/**
 * Wraps the given amounts into a line.
 *
 * @param name Name of the line.
 * @param amounts Amounts of the points, in the order of the time tags.
 * @returns Line to stroke.
 */
function makeLines(name: string, ...amounts: number[]): Line[] {
	return [ {
		name,
		"points": amounts.map((numericalValue, i) => ({
			"label": String(i),
			numericalValue,
			"displayValue": String(numericalValue)
		}))
	} ]
}

/**
 * Builds a color for every given line name.
 *
 * @param names Names to color.
 * @returns Color of every name.
 */
function makeColors(names: string[]): Record<string, string> {
	return names.reduce((colors, name) => ({
		...colors,
		[name]: `color ${name}`
	}), {})
}

const singleColors = makeColors([ "Series 0" ])

const geometry = {
	"x": (index: number) => index * 10,
	"y": (numericalValue: number) => 100 - numericalValue * 10
}

describe("Make line runs function behavior", () => {
	it("can keep a series without gaps in a single run", () => {
		expect(topicFunction(makeLines("Series 0", 1, 2, 3), singleColors, geometry))
			.toHaveLength(1)
	})

	it("can break the stroke at a non finite amount", () => {
		expect(topicFunction(makeLines("Series 0", 1, NaN, 3), singleColors, geometry))
			.toHaveLength(2)
	})

	it("can leave the run after a breaking point out", () => {
		expect(topicFunction(makeLines("Series 0", 1, NaN), singleColors, geometry))
			.toHaveLength(1)
	})

	it("can draw nothing without lines", () => {
		expect(topicFunction([], {}, geometry)).toEqual([])
	})

	it("can draw nothing when every amount is non finite", () => {
		expect(topicFunction(makeLines("Series 0", NaN, NaN), singleColors, geometry))
			.toEqual([])
	})

	it("can place the run at the positions of its points", () => {
		const [run] = topicFunction(makeLines("Series 0", 1, 2), singleColors, geometry)

		expect(run.path).toContain("10")
	})

	it("can give every run the color of its line", () => {
		const runs = topicFunction(
			makeLines("Series 0", 1, NaN, 3),
			singleColors,
			geometry
		)

		expect(runs.map(run => run.color)).toEqual([ "color Series 0", "color Series 0" ])
	})

	it("can keep the color of every line apart", () => {
		const lines = [ ...makeLines("Series 0", 1), ...makeLines("Series 1", 2) ]
		const runs = topicFunction(lines, makeColors([ "Series 0", "Series 1" ]), geometry)

		expect(runs.map(run => run.color)).toEqual([ "color Series 0", "color Series 1" ])
	})
})