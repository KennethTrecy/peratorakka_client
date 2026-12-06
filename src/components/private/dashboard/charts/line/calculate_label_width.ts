import { CHART_CHARACTER_WIDTH, Y_TICK_MARK_GAP } from "#/chart"

export default function calculateLabelWidth(label: string): number {
	const characters = Array.from(label)
	const markCount = characters.filter(character => character === " ").length

	return (characters.length - markCount) * CHART_CHARACTER_WIDTH + markCount * Y_TICK_MARK_GAP
}
