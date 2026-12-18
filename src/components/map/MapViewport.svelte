<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
		onCanvas?: (element: HTMLDivElement | null) => void;
	}

	let { children, onCanvas }: Props = $props();
</script>

<div class="map-viewport">
	<div
		class="map-canvas"
		{@attach (element) => {
			onCanvas?.(element);
			return () => onCanvas?.(null);
		}}
	></div>
	{@render children?.()}
</div>

<style>
	.map-viewport {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 0;
		--map-polygon-fill: var(--color-text-success);
		--map-polygon-line: var(--color-text-success);
		--map-line: var(--color-text-success);
		--map-point: var(--color-text-link);
		--map-point-stroke: var(--color-bg-modal);
	}

	.map-canvas {
		position: absolute;
		inset: 0;
	}

	.map-viewport :global(.maplibregl-ctrl.maplibregl-ctrl-attrib),
	.map-viewport :global(.maplibregl-ctrl-attrib.maplibregl-compact) {
		border: var(--border-default);
		border-radius: var(--border-radius);
		background-color: var(--color-bg-primary);
		color: var(--color-text-primary);
		font-size: var(--font-size-sm);
	}

	.map-viewport :global(.maplibregl-ctrl-attrib a) {
		color: var(--color-text-primary);
		text-decoration: underline;
	}

	.map-viewport :global(.maplibregl-ctrl.maplibregl-ctrl-attrib .maplibregl-ctrl-attrib-button) {
		-webkit-mask-image: url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20fill-rule='evenodd'%20viewBox='0%200%2020%2020'%3E%3Cpath%20d='M4%2010a6%206%200%201%200%2012%200%206%206%200%201%200-12%200m5-3a1%201%200%201%200%202%200%201%201%200%201%200-2%200m0%203a1%201%200%201%201%202%200v3a1%201%200%201%201-2%200'/%3E%3C/svg%3E");
		mask-image: url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20fill-rule='evenodd'%20viewBox='0%200%2020%2020'%3E%3Cpath%20d='M4%2010a6%206%200%201%200%2012%200%206%206%200%201%200-12%200m5-3a1%201%200%201%200%202%200%201%201%200%201%200-2%200m0%203a1%201%200%201%201%202%200v3a1%201%200%201%201-2%200'/%3E%3C/svg%3E");
		-webkit-mask-position: center;
		mask-position: center;
		-webkit-mask-repeat: no-repeat;
		mask-repeat: no-repeat;
		-webkit-mask-size: 20px 20px;
		mask-size: 20px 20px;
		background-color: var(--color-text-primary);
	}

	.map-viewport :global(.maplibregl-ctrl-attrib-button:focus),
	.map-viewport :global(.maplibregl-ctrl-attrib-button:focus-visible) {
		outline: 2px solid var(--color-focus);
		outline-offset: 2px;
	}
</style>
