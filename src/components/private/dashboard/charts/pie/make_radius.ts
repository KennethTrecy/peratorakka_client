import { RADIUS_ALLOWANCE_RATIO } from "#/chart"

export default function makeRadius(boxWidth: number, boxHeight: number): number {
	if (!Number.isFinite(boxWidth) || !Number.isFinite(boxHeight)) {
		return 0
	}

	const halfBox = Math.min(boxWidth, boxHeight) / 2
	return Math.max(halfBox - halfBox * RADIUS_ALLOWANCE_RATIO, 0)
}
