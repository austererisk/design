<script lang="ts">
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';

	interface Item {
		value: string;
		label: string;
	}

	interface Props {
		items: Item[];
		value: string;
		label: string;
		onValueChange: (value: string) => void;
		content: Snippet<[Item]>;
	}

	let { items, value, label, onValueChange, content }: Props = $props();
</script>

<div data-design-tabs>
	<TabsPrimitive.Root {value} {onValueChange}>
		<TabsPrimitive.List aria-label={label} data-design-tabs-list>
			{#each items as item (item.value)}
				<TabsPrimitive.Trigger value={item.value} data-design-tabs-trigger>
					{item.label}
				</TabsPrimitive.Trigger>
			{/each}
		</TabsPrimitive.List>

		{#each items as item (item.value)}
			<TabsPrimitive.Content value={item.value} data-design-tabs-content>
				{@render content(item)}
			</TabsPrimitive.Content>
		{/each}
	</TabsPrimitive.Root>
</div>

<style>
	[data-design-tabs] :global([data-design-tabs-list]) {
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: minmax(0, 1fr);
		gap: 0;
		margin-bottom: var(--space-3);
		padding: var(--space-1);
		border: var(--border);
		border-radius: var(--radius);
		background: var(--color-bg);
	}

	[data-design-tabs] :global([data-design-tabs-trigger]) {
		display: inline-flex;
		min-height: var(--control-height);
		align-items: center;
		justify-content: center;
		padding: 0 var(--space-2);
		border: 0;
		border-radius: var(--radius);
		background: transparent;
		color: var(--color-muted);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		cursor: pointer;
		transition: var(--transition);
	}

	[data-design-tabs] :global([data-design-tabs-trigger]:hover) {
		background: var(--color-hover);
		color: var(--color-fg);
	}

	[data-design-tabs] :global([data-design-tabs-trigger][data-state='active']) {
		background: var(--color-fg);
		color: var(--color-bg);
	}
</style>
