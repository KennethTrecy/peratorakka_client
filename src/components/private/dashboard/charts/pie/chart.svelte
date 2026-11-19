<script lang="ts">
import { onMount, onDestroy } from "svelte"
import { select } from "d3-selection"
import "d3-transition"

import { LEGEND_VISIBLE_ROW_LIMIT } from "#/chart"

import type { ArcGeometry, Pie, LabeledDataPoint, ReactableSlice } from "+/chart"

import { makeArcPath, makePieArcAngles, drawSlice }from "!/index"

import makeArcGeometry from "%/dashboard/charts/pie/make_arc_geometry"
import makeLegendRows from "%/dashboard/charts/pie/make_legend_rows"

import ShortParagraph from "$/typography/short_paragraph.svelte"
import Tooltip from "%/dashboard/charts/tooltip.svelte"

let {
	pies,
	colors
}: {
	pies: Pie[]
	colors: Record<string, string>
} = $props()

let box: HTMLDivElement|null = null
let boxWidth = $state(0)
let boxHeight = $state(0)

onMount(() => {
	const loadedBox = box as HTMLDivElement
	const observer = new ResizeObserver(() => {
		boxWidth = loadedBox.clientWidth
		boxHeight = loadedBox.clientHeight
	})

	observer.observe(loadedBox)
	onDestroy(() => observer.disconnect())
})

let activePie = $state(0)
let activeSliceCount = $derived(pies[activePie].slices.length)

let sliceGroups = $derived(pies.map(pie => pie.slices))
let calculatedPieData = $derived(sliceGroups.map(slices => {
	const arcAngles = makePieArcAngles(slices)
	const sliceColors = slices.map(slice => colors[slice.label])
	const holeRadius = slices.length <= 5 ? 0 : (slices.length <= 10 ? 0.3 : 0.6)
	const radii = makeArcGeometry(boxWidth, boxHeight, holeRadius ?? 0)
	const legends = makeLegendRows(colors, slices)
	const isEmpty = slices.length === 0 || boxWidth <= 0 || boxHeight <= 0

	return {
		arcAngles,
		sliceColors,
		holeRadius,
		radii,
		legends,
		isEmpty
	}
}))
let activeLegendRows = $derived(calculatedPieData[activePie].legends)

let hoveredSlice = $state<LabeledDataPoint|null>(null)
let pointerX = $state(0)
let pointerY = $state(0)

let hasTooltip = $derived(hoveredSlice !== null)
let tooltipContent = $derived(
	hoveredSlice === null
		? { "caption": "", "detail": "" }
		: { "caption": hoveredSlice.label, "detail": hoveredSlice.displayValue }
)

function hoverSlice(event: PointerEvent, geometry: ArcGeometry, slice: ReactableSlice): void {
	pointerX = event.clientX
	pointerY = event.clientY
	hoveredSlice = slice.data

	select<SVGPathElement, ReactableSlice>(event.currentTarget as SVGPathElement)
		.call(drawSlice, geometry, slice.data.label, slice)
}

function leaveSlice(node: SVGPathElement, geometry: ArcGeometry, slice: ReactableSlice): void {
	if (hoveredSlice?.label === slice.data.label) {
		hoveredSlice = null
	}

	select<SVGPathElement, ReactableSlice>(node)
		.call(drawSlice, geometry, null, slice)
}

function movePointer(event: PointerEvent): void {
	pointerX = event.clientX
	pointerY = event.clientY
}

let chartClasses = $derived([
	"pie_chart",
	(activeSliceCount < 11 ? "small" : "big")
].join(" "))
</script>

<div
	class={chartClasses}
	style:--legend-visible-row-limit={LEGEND_VISIBLE_ROW_LIMIT}>
	{#if activeLegendRows.length > 0}
		<ul class="legend" aria-hidden="true">
			{#each activeLegendRows as row}
				<li class="row">
					<span
						class="swatch"
						style:background-color={row.color}>
					</span>
					<span class="label">{row.label}</span>
					<span class="value">{row.value}</span>
				</li>
			{/each}
		</ul>
	{/if}

	<div class="board" bind:this={box}>
		{#each calculatedPieData as calculatedPieSlices}
			{#if !calculatedPieSlices.isEmpty}
				<svg width={boxWidth} height={boxHeight}>
					<g transform="translate({boxWidth / 2}, {boxHeight / 2})">
						{#each calculatedPieSlices.arcAngles as slice (slice.data.label)}
							<path
								d={makeArcPath(
									calculatedPieSlices.radii,
									hoveredSlice?.label ?? null
								)(slice)}
								data-slice-key={slice.data.label}
								fill={colors[slice.data.label]}
								role="img"
								aria-label="{slice.data.label}: {slice.data.displayValue}"
								onpointerenter={event => hoverSlice(
									event,
									calculatedPieSlices.radii,
									slice
								)}
								onpointermove={movePointer}
								onpointerleave={event => leaveSlice(
									event.currentTarget as SVGPathElement,
									calculatedPieSlices.radii,
									slice
								)} />
						{/each}
					</g>
				</svg>
			{/if}
			{#if calculatedPieSlices.arcAngles.length === 0}
				<ShortParagraph>The chart could not be drawn.</ShortParagraph>
			{/if}
		{/each}
	</div>
</div>

{#if hasTooltip}
	<Tooltip
		caption={tooltipContent.caption}
		detail={tooltipContent.detail}
		x={pointerX}
		y={pointerY} />
{/if}

<style lang="scss">
.pie_chart {
	--legend-row-height: 0.825rem;

	display: flex;
	flex-direction: column;
	gap: 0.25rem;
	min-width: 0;
}

.board {
	flex: 1;
	min-height: 0;
}

svg {
	display: block;
	overflow: visible;
}

path {
	transition: opacity 100ms;
}

path:hover {
	opacity: 0.85;
}

.small .board {
	min-height: 12rem;
}

.big .board {
	min-height: 40rem;
}

.legend {
	flex: none;
	max-height: calc(var(--legend-visible-row-limit) * var(--legend-row-height));
	overflow-y: auto;
	overscroll-behavior: contain;
	scrollbar-width: thin;
	display: flex;
	flex-direction: column;
	gap: 0.0625rem;
	margin: 0;
	padding: 0;
	list-style: none;
}

.row {
	flex: none;
	height: var(--legend-row-height);
	display: flex;
	align-items: baseline;
	gap: 0.25rem;
	font-size: var(--legend-row-height);
}

.swatch {
	flex: none;
	align-self: baseline;
	width: 0.5rem;
	height: 0.5rem;
	border-radius: 50%;
}

.label {
	overflow: hidden;
	flex: 1;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.value {
	flex: none;
	opacity: 0.7;
	white-space: nowrap;
}
</style>
