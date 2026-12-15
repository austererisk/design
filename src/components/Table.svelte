<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label: string;
		class?: string;
		children: Snippet;
	}

	let { label, class: className = '', children }: Props = $props();
</script>

<div data-design-table="" class={className || undefined}>
	<table>
		<caption class="sr-only">{label}</caption>
		{@render children()}
	</table>
</div>

<style>
	:global([data-design-table]) {
		overflow: auto;
		border: var(--border);
		border-radius: var(--radius);
		background: var(--color-bg);
	}

	:global([data-design-table] table) {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--font-size-sm);
	}

	:global([data-design-table] th),
	:global([data-design-table] td) {
		height: var(--row-height, var(--control-height));
		padding: 0 var(--space-3);
		border-bottom: var(--border);
		text-align: left;
		white-space: nowrap;
	}

	:global([data-design-table] th) {
		position: sticky;
		top: 0;
		z-index: 1;
		background: var(--color-bg);
		color: var(--color-fg);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
	}

	@media (hover: hover) {
		:global([data-design-table] tbody tr:hover) {
			background: var(--color-hover);
		}
	}

	@media (hover: none) {
		:global([data-design-table] tbody tr:active) {
			background: var(--color-hover);
		}
	}

	:global([data-design-table] tbody tr[data-selected]) {
		background: var(--color-hover);
	}

	:global([data-design-table] tbody tr:last-child td) {
		border-bottom: 0;
	}

	:global([data-design-table] [data-name-column]) {
		font-weight: var(--font-weight-medium);
	}

	@media (max-width: 47.99em) {
		:global([data-design-table] th),
		:global([data-design-table] td) {
			padding: 0 var(--space-2);
		}
	}
</style>
