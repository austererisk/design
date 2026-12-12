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
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-body);
	}

	:global([data-design-table] table) {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--mantine-font-size-sm);
		--table-hover-color: light-dark(
			var(--mantine-color-gray-1),
			var(--mantine-color-dark-5)
		);
	}

	:global([data-design-table] th),
	:global([data-design-table] td) {
		height: var(--row-height, var(--mantine-spacing-xl));
		padding: 0 var(--mantine-spacing-md);
		border-bottom: 1px solid
			light-dark(var(--mantine-color-gray-3), var(--mantine-color-dark-4));
		text-align: left;
		white-space: nowrap;
	}

	:global([data-design-table] th) {
		position: sticky;
		top: 0;
		z-index: 1;
		background: var(--mantine-color-body);
		color: var(--mantine-color-text);
		font-size: var(--mantine-font-size-sm);
		font-weight: var(--mantine-font-weight-medium);
	}

	@media (hover: hover) {
		:global([data-design-table] tbody tr:hover) {
			background: var(--table-hover-color);
		}
	}

	@media (hover: none) {
		:global([data-design-table] tbody tr:active) {
			background: var(--table-hover-color);
		}
	}

	:global([data-design-table] tbody tr[data-selected]) {
		background: var(--table-hover-color);
	}

	:global([data-design-table] tbody tr:last-child td) {
		border-bottom: 0;
	}

	:global([data-design-table] [data-name-column]) {
		font-weight: var(--mantine-font-weight-medium);
	}

	@media (max-width: 47.99em) {
		:global([data-design-table] th),
		:global([data-design-table] td) {
			padding: 0 calc(var(--mantine-spacing-md) * 0.5);
		}
	}
</style>
