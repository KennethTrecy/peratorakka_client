<script lang="ts">
let {
	caption,
	detail,
	x,
	y
}: {
	caption: string
	detail: string
	x: number
	y: number
} = $props()
</script>

<div
	class="tooltip"
	role="tooltip"
	style:left="{x}px"
	style:top="{y}px">
	<strong class="caption">{caption}</strong>
	<span class="detail">{detail}</span>
</div>

<style lang="scss">
.tooltip {
	--tooltip-surface: var(--md-sys-color-surface-light);
	--tooltip-on-surface: var(--md-sys-color-on-surface-light);
	--tooltip-outline: var(--md-sys-color-outline-light);

	position: fixed;
	z-index: 10;
	transform: translate(-50%, -125%);
	display: flex;
	flex-direction: column;
	gap: 0.125rem;
	max-width: 16rem;
	padding: 0.375rem 0.5rem;
	border: 1px solid var(--tooltip-outline);
	border-radius: 0.25rem;
	box-shadow: 0 0.125rem 0.5rem rgb(0 0 0 / 0.25);
	background-color: var(--tooltip-surface);
	color: var(--tooltip-on-surface);
	text-align: center;
	// The pointer must reach the slice beneath the tooltip, not the tooltip itself.
	pointer-events: none;
}

// The mode is an attribute of the page, so the tooltip follows it without knowing the mode itself.
:global(html[theme="dark"]) .tooltip {
	--tooltip-surface: var(--md-sys-color-surface-dark);
	--tooltip-on-surface: var(--md-sys-color-on-surface-dark);
	--tooltip-outline: var(--md-sys-color-outline-dark);
}

.caption {
	overflow-wrap: anywhere;
	font-size: 0.75rem;
}

.detail {
	overflow-wrap: anywhere;
	font-size: 0.6875rem;
}
</style>
