// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach } from "vitest"
import { select } from "d3-selection"

import type { PieArcDatum } from "d3-shape"

import type { ArcGeometry, LabeledDataPoint } from "+/chart"

import topicFunction from "./draw_slice"
import makeArcGeometry from "%/dashboard/charts/pie/make_arc_geometry"

function makeGeometry(): ArcGeometry {
	return makeArcGeometry(200, 200, 0)
}

function makeArc(key: string): PieArcDatum<LabeledDataPoint> {
	return {
		"data": {
			"label": key,
			"numericalValue": 1,
			"displayValue": "1"
		},
		"index": 0,
		"value": 1,
		"startAngle": 0,
		"endAngle": Math.PI,
		"padAngle": 0
	}
}

/**
 * Attaches a path to the document so that a selection can wrap it.
 *
 * @param node Path to attach.
 * @returns Path in the document.
 */
function makePath(): SVGPathElement {
	const node = document.createElementNS("http://www.w3.org/2000/svg", "path")
	document.body.append(node)
	return node
}

/**
 * Draws a slice onto a path and waits for the running transition.
 *
 * @param node Path to draw on.
 * @param hoveredKey Key of the hovered slice, or `null` for the resting radius.
 * @param arc Slice to draw.
 */
async function draw(
	node: SVGPathElement,
	hoveredKey: string|null,
	arc: PieArcDatum<LabeledDataPoint>
): Promise<void> {
	select<SVGPathElement, PieArcDatum<LabeledDataPoint>>(node)
		.call(topicFunction, makeGeometry(), hoveredKey, arc)

	await new Promise(resolve => setTimeout(resolve, 200))
}

let node: SVGPathElement

beforeEach(() => {
	node = makePath()
})

afterEach(() => {
	node.remove()
})

describe("Draw slice function behavior", () => {
	it("can draw the slice it is given instead of reading the datum of the node", async () => {
		await draw(node, null, makeArc("0:0"))

		expect(node.getAttribute("d")).toBeTruthy()
	})

	it("can keep the path free of undefined coordinates", async () => {
		await draw(node, null, makeArc("0:0"))

		const path = node.getAttribute("d") ?? ""

		expect(path).not.toContain("undefined")
		expect(path).not.toContain("NaN")
	})

	it("can grow the slice whose key is hovered", async () => {
		await draw(node, null, makeArc("0:0"))
		const resting = node.getAttribute("d")

		await draw(node, "0:0", makeArc("0:0"))

		expect(node.getAttribute("d")).not.toEqual(resting)
	})

	it("can keep the slice resting while another key is hovered", async () => {
		await draw(node, null, makeArc("0:0"))
		const resting = node.getAttribute("d")

		await draw(node, "1:1", makeArc("0:0"))

		expect(node.getAttribute("d")).toEqual(resting)
	})

	it("can restore the resting radius after a hover", async () => {
		await draw(node, null, makeArc("0:0"))
		const resting = node.getAttribute("d")

		await draw(node, "0:0", makeArc("0:0"))
		await draw(node, null, makeArc("0:0"))

		expect(node.getAttribute("d")).toEqual(resting)
	})
})
