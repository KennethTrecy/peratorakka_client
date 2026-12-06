<script lang="ts">
import type { LabeledDataPoint, LegendRow, Line, RawDataPoint } from "+/chart"

import { onMount, onDestroy } from "svelte"

import { LEGEND_VISIBLE_ROW_LIMIT } from "#/chart"

import calculateLabelWidth from "%/dashboard/charts/line/calculate_label_width"
import drawPoint from "%/dashboard/charts/line/draw_point"
import makeChartExtent from "%/dashboard/charts/line/make_chart_extent"
import makeLegendRows from "%/dashboard/charts/pie/make_legend_rows"
import { makeLineRuns, makePlotGeometry }from "!/index"

import Legend from "%/dashboard/charts/legend.svelte"
import ShortParagraph from "$/typography/short_paragraph.svelte"
import Tooltip from "%/dashboard/charts/tooltip.svelte"

let {
	lines,
	horizontalTicks,
	verticalTicks,
	colors,
	toggleLabel
}: {
	lines: Line[]
	horizontalTicks: string[]
	verticalTicks: RawDataPoint[]
	colors: Record<string, string>
	toggleLabel: (label: string) => void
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

const Y_LABEL_GAP = 6
const X_TICK_HEIGHT = 18

let shownLines = $derived(lines.filter(line => line.points.some(point => point.numericalValue > 0)))
let extent = $derived(makeChartExtent(shownLines, horizontalTicks))

let axisWidth = $derived(Math.max(
	...verticalTicks.map(tick => calculateLabelWidth(tick.displayValue)),
	0
))
let plotWidth = $derived(Math.max(boxWidth - axisWidth - Y_LABEL_GAP, 0))
let plotHeight = $derived(Math.max(boxHeight - X_TICK_HEIGHT, 0))
let isWidthless = $derived(boxWidth <= 0)

let geometry = $derived(makePlotGeometry(plotWidth, plotHeight, extent.horizontal, extent.vertical))

let runs = $derived(makeLineRuns(shownLines, colors, geometry))

let hoveredSeriesIndex = $state<number|null>(null)
let shownLegends = $derived(findNthPointData(
	hoveredSeriesIndex === null ? horizontalTicks.length - 1 : hoveredSeriesIndex
))

function findNthPointData(index: number): LegendRow[] {
	return makeLegendRows(
		colors,
		lines.map(line => line.points[index]).filter(Boolean)
	)
}

let hoveredPoint = $state<[ string, string ]|null>(null)
let pointerX = $state(0)
let pointerY = $state(0)

let hasTooltip = $derived(hoveredPoint !== null)
let tooltipContent = $derived(hoveredPoint === null
	? { "caption": "", "detail": "" }
	: { "caption": hoveredPoint[0], "detail": hoveredPoint[1] }
)

let isEmpty = $derived(
	shownLines.length === 0
	|| shownLines.every(line => line.points.every(point => !Number.isFinite(point.numericalValue)))
)

function hoverPoint(event: PointerEvent, index: number, point: LabeledDataPoint): void {
	// The tooltip is fixed to the viewport, so it needs the position before it is shown for the
	// first time, otherwise it would flash at the origin.
	pointerX = event.clientX
	pointerY = event.clientY
	hoveredSeriesIndex = index
	hoveredPoint = [ point.label, point.displayValue ]
}

function leavePoint(point: LabeledDataPoint): void {
	if (
		Array.isArray(hoveredPoint)
		&& hoveredPoint[0] === point.label
		&& hoveredPoint[1] === point.displayValue
	) {
		hoveredSeriesIndex = null
		hoveredPoint = null
	}
}

function movePointer(event: PointerEvent): void {
	pointerX = event.clientX
	pointerY = event.clientY
}

let isSmall = $derived(horizontalTicks.length < 14)
let chartClasses = $derived([
	"line_chart",
	(isSmall ? "small" : "big")
].join(" "))
</script>

<div class={chartClasses} style:--legend-visible-row-limit={LEGEND_VISIBLE_ROW_LIMIT}>
	{#if shownLegends.length > 0}
		<Legend {shownLegends} {toggleLabel}/>
	{/if}

	<div class="board" bind:this={box}>
		{#if !isEmpty && !isWidthless}
			<svg width={boxWidth} height={boxHeight} role="img">
				<g transform="translate({axisWidth + Y_LABEL_GAP}, 0)">
					{#each verticalTicks as tick}
						<line
							class="grid_line"
							x1={0}
							x2={plotWidth}
							y1={geometry.y(tick.numericalValue)}
							y2={geometry.y(tick.numericalValue)} />
					{/each}

					{#each verticalTicks as tick}
						<text
							class="y_component"
							x={0}
							y={geometry.y(tick.numericalValue)}
							text-anchor="end"
							dominant-baseline="middle">{tick.displayValue}</text>
					{/each}

					{#each horizontalTicks as tick, i}
						<text
							class="x_component label_component"
							x={geometry.x(i)}
							y={plotHeight}
							text-anchor={isSmall ? "middle" : "right"}
							transform-origin={isSmall ? "center" : "right"}>{tick}</text>
					{/each}

					{#each runs as run}
						<path
							class="stroke"
							d={run.path}
							fill="none"
							stroke={run.color} />
					{/each}

					{#each shownLines as line}
						{#each line.points as point, i}
							{#if Number.isFinite(point.numericalValue)}
								<path
									class="dot"
									d={drawPoint(geometry, hoveredPoint)(i, point)}
									fill={colors[line.name]}
									role="img"
									aria-label="{line.name}: {point.displayValue}"
									onpointerenter={event => hoverPoint(event, i, point)}
									onpointermove={movePointer}
									onpointerleave={() => leavePoint(point)} />
							{/if}
						{/each}
					{/each}
				</g>
			</svg>
		{/if}

		{#if isEmpty}
			<ShortParagraph>The chart could not be drawn.</ShortParagraph>
		{/if}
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
.line_chart {
	// Single source of truth for the size of a legend row, used by both the rows and their limit.
	--legend-row-height: 0.825rem;

	display: flex;
	flex-direction: column;
	gap: 0.25rem;
	min-width: 0;

	flex: 1;
	width: 100%;
}

.board {
	flex: 1;
	min-height: 12rem;
}

svg {
	display: block;
	overflow: visible;
}

.small .board {
	min-height: 12rem;
}

.big .board {
	min-height: 30rem;
}

.grid_line {
	stroke: currentcolor;
	stroke-width: 1px;
	opacity: 0.15;
	vector-effect: non-scaling-stroke;
}

.y_component,
.x_component {
	fill: currentcolor;
	font-size: 0.625rem;
	opacity: 0.7;
}

.big .board .label_component {
	transform-box: fill-box;
	transform: translateX(-100%) translateY(-200%) rotate(-45deg);
}

.stroke {
	stroke-width: 2px;
	stroke-linecap: round;
	stroke-linejoin: round;
	opacity: 0.75;
}

.dot {
	transition: opacity 100ms;
	cursor: pointer;
}

.dot:hover {
	opacity: 0.8;
}
</style>
