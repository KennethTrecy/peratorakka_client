<script lang="ts">
import type { Writable } from "svelte/store"
import type { PrecisionFormat, Currency, Formula, NumericalToolConfiguration } from "+/entity"
import type { GeneralError, NumericalToolConclusion, Star } from "+/rest"
import type { GridCellKind } from "+/component"

import { VERTICAL_LINE_MAJOR_TICK_COUNT } from "#/chart"

import { identifyColors, findGlobalExtent } from "!/index"

import formatStar from "$/utility/format_star"
import findConstellationFormat from "$/utility/find_constellation_format"

import BaseCard from "%/dashboard/dashboard_card/base.svelte"
import Chart from "%/dashboard/charts/line/chart.svelte"
import Flex from "$/layout/flex.svelte"
import ShortParagraph from "$/typography/short_paragraph.svelte"

let {
	currencyPrecisionFormat,
	currency,
	formulae,
	precisionFormats,
	name,
	configuration,
	referenceDate,
	conclusion,
	IDPrefix,
	formID,
	isConnecting,
	errors,
	view,
	refresh
}: {
	currency: Currency|null
	currencyPrecisionFormat: PrecisionFormat|null
	formulae: Formula[]
	precisionFormats: PrecisionFormat[]
	name: string
	configuration: NumericalToolConfiguration
	referenceDate: string
	conclusion: NumericalToolConclusion
	IDPrefix: string
	formID: string
	isConnecting: Writable<boolean>
	errors: Writable<GeneralError[]>
	view: (referenceDate: string) => Promise<void>
	refresh: () => Promise<void>
} = $props()

let excludedLabels = $state<string[]>([])

let cardName = $derived(`${name} Line Chart`)
let timeTags = $derived(conclusion.time_tags)
let timeTagCount = $derived(timeTags.length)
let constellations = $derived(conclusion.constellations)
let hasMultipleTimes = $derived(timeTags.length > 1)

let reducedConstellations = $derived(constellations.filter(
	constellation => constellation.stars.some(star => star.numerical_value !== 0)
))

let chartNames = $derived(Array.from(new Set(
	reducedConstellations.map(constellation => constellation.name)
)))
let colors = $derived(identifyColors(chartNames).reduce(
	(accumulatedColors, currentColor, i) => {
		const lineName = chartNames[i]
		const temporaryColors = {
			...accumulatedColors,
			[lineName]: currentColor
		}

		return timeTags.reduce((colors, timeTag) => ({
			...colors,
			[makePointLabel(lineName, timeTag)]: currentColor
		}), temporaryColors)
	},
	{}
))

let lines = $derived(reducedConstellations.map(constellation => {
	const { name, stars } = constellation
	const isExcluded = excludedLabels.indexOf(name) > -1

	return ({
		name,
		"points": stars.map((star, i) => ({
			"label": makePointLabel(name, timeTags[i]),
			"numericalValue": isExcluded
				? 0
				: star.numerical_value,
			"displayValue": isExcluded ? formatNumericalValue(name, {
				"display_value": "0"
			}) : formatNumericalValue(name, star)
		}))
	})
}))

let verticalTicks = $derived((() => {
	const values = lines.flatMap(line => line.points.map(point => point.numericalValue))
	const [ globalMinimum, globalMaximum ] = findGlobalExtent(values)

	return Array.from({ length: VERTICAL_LINE_MAJOR_TICK_COUNT }, (_, i) => {
		const value = globalMinimum + (
			(globalMaximum - globalMinimum) / (VERTICAL_LINE_MAJOR_TICK_COUNT - 1)
		) * i

		return {
			"numericalValue": value,
			"displayValue": formatNumericalValue(lines[0].name, {
				"display_value": String(value)
			})
		}
	})
})())

let kind = $derived<GridCellKind>(
	timeTags.length < 7
		? "pair"
		: (
			timeTags.length < 10
				? "almost_full"
				: "full"
		)
)

function formatNumericalValue(name: string, star: Pick<Star, "display_value">) {
	const { outputFormat, precisionFormat } = findConstellationFormat(
		precisionFormats,
		formulae,
		configuration,
		currencyPrecisionFormat,
		name
	)
	const amount = formatStar(
		outputFormat,
		precisionFormat,
		currency,
		star
	)

	let oldAmount = amount
	let newAmount = amount.replace(/(\d)-/, "$10")
	while (oldAmount !== newAmount) {
		oldAmount = newAmount
		newAmount = oldAmount.replace(/(\d)-/, "$10")
	}

	return newAmount
}

function makePointLabel(lineName: string, timeTag: string): string {
	return `${lineName} (${timeTag})`
}

function toggleLabel(targetLabel: string) {
	const originalLineName = chartNames.find(name => targetLabel.slice(0, name.length) === name)

	if (typeof originalLineName === "undefined") return

	const i = excludedLabels.indexOf(originalLineName)

	if (i === -1) excludedLabels = [ ...excludedLabels, originalLineName ]
	else excludedLabels = excludedLabels.filter(label => originalLineName != label)
}
</script>

<BaseCard
	{kind}
	rowSpan={timeTags.length < 7 ? Math.max(timeTags.length / 2, 3) : 5 * 2}
	name={cardName}
	{referenceDate}
	{IDPrefix}
	{formID}
	{isConnecting}
	{errors}
	{view}
	{refresh}>
	{#snippet resource_info()}
		<Flex mustPad={false} direction="column">
			<Chart
				{lines}
				horizontalTicks={timeTags}
				{verticalTicks}
				{colors}
				{toggleLabel}/>
			<ShortParagraph>
				The line chart above shows the data from {timeTags[0]}{#if hasMultipleTimes}&nbsp; to {timeTags[timeTagCount - 1]}{/if}.
			</ShortParagraph>
		</Flex>
	{/snippet}
</BaseCard>
