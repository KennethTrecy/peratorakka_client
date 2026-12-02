import { describe, it, expect } from "vitest"

import topicFunction from "./make_arc_path"

import type { ArcGeometry, LabeledDataPoint } from "+/chart"

import makeArcGeometry from "%/dashboard/charts/pie/make_arc_geometry"
import makePieArcAngles from "!/pie/make_pie_arc_angles"

function makeSlices(amounts: number[], labels: string[]): LabeledDataPoint[] {
	return amounts.map((numericalValue, i) => ({
		"label": labels[i] ?? "",
		numericalValue,
		"displayValue": String(numericalValue)
	}))
}

function makePaths(amounts: number[], labels: string[]): string[] {
	const geometry = makeArcGeometry(200, 200, 0)
	const arcs = makePieArcAngles(makeSlices(amounts, labels))

	return arcs.map(arc => topicFunction(geometry, null)(arc) ?? "")
}

describe("Make arc path function behavior", () => {
	it("can keep the path free of NaN coordinates", () => {
		const paths = makePaths([ 3, 1 ], [ "A", "B" ])

		expect(paths.every(path => path.length > 0)).toBe(true)
		expect(paths.every(path => !path.includes("NaN"))).toBe(true)
	})

	it("can keep the path free of NaN coordinates in an all zero pie", () => {
		const paths = makePaths([ 0, 0 ], [ "A", "B" ])

		expect(paths.every(path => !path.includes("NaN"))).toBe(true)
	})

	it("can put the hovered slice further out", () => {
		const geometry: ArcGeometry = makeArcGeometry(200, 200, 0)
		const arc = makePieArcAngles(makeSlices([ 3 ], [ "A" ]))[0]

		const resting = topicFunction(geometry, null)(arc) ?? ""
		const hovered = topicFunction(geometry, arc.data.label)(arc) ?? ""

		expect(hovered).not.toBe(resting)
	})

	it("can keep the other slices resting during a hover", () => {
		const geometry = makeArcGeometry(200, 200, 0)
		const arc = makePieArcAngles(makeSlices([ 3 ], [ "A" ]))[0]

		expect(topicFunction(geometry, "other")(arc)).toBe(topicFunction(geometry, null)(arc))
	})

	it("can keep the path free of NaN coordinates with a hole", () => {
		const geometry = makeArcGeometry(200, 200, 0.5)
		const arc = makePieArcAngles(makeSlices([ 3 ], [ "A" ]))[0]

		expect(topicFunction(geometry, null)(arc)).not.toContain("NaN")
	})
})
