import type { ArcGeometry } from "+/chart"

import makeHoverRadius from "%/dashboard/charts/pie/make_hover_radius"
import makeRadius from "%/dashboard/charts/pie/make_radius"

/**
 * @param boxWidth Width of the drawing box.
 * @param boxHeight Height of the drawing box.
 * @param hole Share of the radius left hollow by the most recent series.
 * @returns Radii of the slices in the box.
 */
export default function makeArcGeometry(
	boxWidth: number,
	boxHeight: number,
	hole: number
): ArcGeometry {
	const outerRadius = makeRadius(boxWidth, boxHeight)
	// A NaN share turns the inner radius into NaN, which makes every arc path disappear.
	const holeRatio = Number.isFinite(hole) ? hole : 0

	return {
		"innerRadius": outerRadius * holeRatio,
		"outerRadius": outerRadius,
		"hoverRadius": makeHoverRadius(boxWidth, boxHeight)
	}
}
