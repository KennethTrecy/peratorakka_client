<script lang="ts">
import type { Writable } from "svelte/store"
import type {
	PrecisionFormat,
	Currency,
	Formula,
	NumericalToolConfiguration
} from "+/entity"
import type {
	GeneralError,
	NumericalToolConclusion,
	AcceptableConstellationKind,
	Constellation
} from "+/rest"
import type { NumericalChartVariant, PieChartVariant } from "+/chart"

import { ACCEPTABLE_CONSTELLATION_KINDS } from "#/rest"
import { NUMBER_NUMERICAL_TOOL_KIND, PIE_NUMERICAL_TOOL_KIND } from "#/entity"

import { identifyColors } from "!/index"

import convertSnakeCaseToProperCase from "$/utility/convert_snake_case_to_proper_case"
import findConstellationFormat from "$/utility/find_constellation_format"
import formatPercentage from "$/utility/format_percentage"
import formatStar from "$/utility/format_star"

import BaseCard from "%/dashboard/dashboard_card/base.svelte"
import NumberVisualizer from "%/dashboard/dashboard_card/number.svelte"
import Chart from "%/dashboard/charts/pie/chart.svelte"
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

let timeTags = $derived(conclusion.time_tags)
let timeTagCount = $derived(timeTags.length)
let constellations = $derived(conclusion.constellations)
let hasMultipleTimes = $derived(timeTags.length > 1)

let reducedConstellations = $derived(constellations.filter(
	constellation => constellation.stars.some(star => star.numerical_value !== 0)
))
let constellationGroups = $derived(reducedConstellations.reduce((groups, constellation) => ({
	...groups,
	[constellation.kind]: typeof groups[constellation.kind] === "undefined" ? [
		constellation
	] : [
		...groups[constellation.kind],
		constellation
	]
}), {} as Record<AcceptableConstellationKind, Constellation[]>))
let constellationCollection = $derived(ACCEPTABLE_CONSTELLATION_KINDS.map(kind => ({
	kind,
	"group": constellationGroups[kind] ?? []
})).filter(collection => collection.group.length > 0))

let chartNames = $derived(Array.from(new Set(
	constellationCollection.flatMap(collection => collection.group.map(
		constellation => constellation.name
	))
)))
let colorSpecification = $derived(identifyColors(chartNames).reduce(
	(accumulatedColors, currentColor, i) => {
		return {
			...accumulatedColors,
			[chartNames[i]]: currentColor
		}
	},
	{}
))

let chartInfos = $derived(
	constellationCollection.map(collection => {
		const remainingGroup = collection.group.filter(
			member => excludedLabels.indexOf(member.name) === -1
		)

		if (remainingGroup.length === 0) return null

		if (remainingGroup.length === 1) {
			return {
				"variant": "number",
				"constellations": remainingGroup,
				timeTags
			}
		}

		return {
			"variant": PIE_NUMERICAL_TOOL_KIND,
			"kind": collection.kind,
			"colors": colorSpecification,
			"pies": timeTags.map((_, i) => {
				const sum = collection.group.reduce(
					(previousSum, otherConstellation) => (
						previousSum + (
							excludedLabels.indexOf(otherConstellation.name) > -1
								? 0
								: otherConstellation.stars[timeTagCount - i - 1].numerical_value
						)
					),
					0
				)

				const slices = collection.group.map(
					constellation => {
						const label = constellation.name
						const isExcluded = excludedLabels.indexOf(label) > -1

						return ({
							label,
							"numericalValue": isExcluded
								? 0
								: constellation.stars[timeTagCount - i - 1].numerical_value,
							"displayValue": (() => {
								const { outputFormat, precisionFormat } = findConstellationFormat(
									precisionFormats,
									formulae,
									configuration,
									currencyPrecisionFormat,
									label
								)
								const rawAmount = constellation.stars[timeTagCount - i - 1]
								const amount = formatStar(
									outputFormat,
									precisionFormat,
									currency,
									rawAmount
								)

								const percentage = formatPercentage(
									isExcluded ? 0 : rawAmount.numerical_value,
									sum,
									2
								)

								return `${amount} (${percentage})`
							})()
						})
					}
				)

				return {
					sum,
					slices
				}
			})
		}
	}).filter(variant => variant !== null) as (NumericalChartVariant|PieChartVariant)[]
)

function toggleLabel(targetLabel: string) {
	const i = excludedLabels.indexOf(targetLabel)

	if (i === -1) excludedLabels = [ ...excludedLabels, targetLabel ]
	else excludedLabels = excludedLabels.filter(label => targetLabel != label)
}
</script>

{#each chartInfos as chartInfo, i}
	{#if chartInfo.variant === NUMBER_NUMERICAL_TOOL_KIND}
		<NumberVisualizer
			{currencyPrecisionFormat}
			{currency}
			{formulae}
			{precisionFormats}
			{name}
			{configuration}
			{referenceDate}
			conclusion={{
				"time_tags": chartInfo.timeTags,
				"constellations": chartInfo.constellations
			}}
			IDPrefix={`group_${i}_${IDPrefix}`}
			formID={`group_${i}_${formID}`}
			{isConnecting}
			{errors}
			{view}
			{refresh}/>
	{:else}
		{@const starCount = Object.keys(chartInfo.colors).length}
		{@const cardName = `Composition of ${
			convertSnakeCaseToProperCase(chartInfo.kind)
		}s (instructed by ${name})`}
		<BaseCard
			kind={starCount < 10 ? "triad" : "almost_full"}
			rowSpan={starCount < 10 ? 3 * 2 : 5 * 2}
			name={cardName}
			{referenceDate}
			{IDPrefix}
			{formID}
			{isConnecting}
			{errors}
			{view}
			{refresh}>
			{#snippet resource_info()}
				<Chart pies={chartInfo.pies} colors={chartInfo.colors} {toggleLabel}/>
				<ShortParagraph>
					The pie chart above shows the data from {timeTags[0]}{#if
					hasMultipleTimes}&nbsp;(inner pie) to {timeTags[timeTagCount - 1]} (outer
					pie){/if}.
				</ShortParagraph>
			{/snippet}
		</BaseCard>
	{/if}
{/each}
