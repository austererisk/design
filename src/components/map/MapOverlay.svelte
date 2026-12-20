<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		placement?: 'top' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
	}

	let { children, placement = 'top' }: Props = $props();
</script>

<div class="map-overlay" data-placement={placement}>
	{@render children()}
</div>

<style>
	.map-overlay {
		position: absolute;
		z-index: var(--z-index-raised);
		pointer-events: none;
	}

	.map-overlay > :global(*) {
		pointer-events: auto;
	}

	.map-overlay[data-placement="top"] {
		top: var(--spacing-md);
		right: var(--spacing-md);
		left: var(--spacing-md);
		z-index: var(--z-index-page-overlay);
	}

	.map-overlay[data-placement="top-start"] {
		top: var(--spacing-md);
		left: var(--spacing-md);
		max-width: min(18rem, calc(100% - var(--spacing-md) * 2));
		max-height: 40%;
		overflow: auto;
	}

	.map-overlay[data-placement="top-end"] {
		top: var(--spacing-md);
		right: var(--spacing-md);
		max-width: min(22rem, calc(100% - var(--spacing-md) * 2));
		max-height: 65%;
		overflow: auto;
	}

	.map-overlay[data-placement="bottom-start"] {
		left: var(--spacing-md);
		bottom: calc(var(--spacing-md) + var(--height-menu-item));
		max-width: calc(100% - var(--spacing-md) * 2);
	}

	.map-overlay[data-placement="bottom-end"] {
		right: var(--spacing-md);
		bottom: calc(var(--spacing-md) + var(--height-menu-item));
		max-width: calc(100% - var(--spacing-md) * 2);
	}
</style>
