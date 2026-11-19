<script lang="ts">
import type { LegendRow } from "+/chart"

let {
	shownLegends,
	toggleLabel
}: {
	shownLegends: LegendRow[]
	toggleLabel: (label: string) => void
} = $props()
</script>

<div class="legend">
	{#each shownLegends as row}
		<button class="row" onclick={event => toggleLabel(row.label)}>
			<span
				class="swatch"
				style:background-color={row.color}>
			</span>
			<span class="label">{row.label}</span>
			<span class="value">{row.value}</span>
		</button>
	{/each}
</div>

<style lang="scss">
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
	padding: 0.25em 0em;
}

.row {
	flex: none;
	height: var(--legend-row-height);
	display: flex;
	align-items: baseline;
	gap: 0.25rem;
	font-size: var(--legend-row-height);
	border: 0em;
	background: none;
	appearance: unset;
	text-align: left;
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
