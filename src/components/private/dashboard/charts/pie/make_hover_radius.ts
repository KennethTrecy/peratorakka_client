import { HOVER_GROWTH_RATIO } from "#/chart"

import makeRadius from "%/dashboard/charts/pie/make_radius"

export default function makeHoverRadius(boxWidth: number, boxHeight: number): number {
	const radius = makeRadius(boxWidth, boxHeight)
	return radius * (1 + HOVER_GROWTH_RATIO)
}
