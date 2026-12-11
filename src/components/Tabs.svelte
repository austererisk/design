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
		margin-bottom: var(--mantine-spacing-md);
		padding: calc(var(--mantine-spacing-md) * 0.25);
		border-radius: var(--mantine-radius-md);
		background: light-dark(var(--mantine-color-gray-1), var(--mantine-color-dark-8));
	}

	[data-design-tabs] :global([data-design-tabs-trigger]) {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 3px 10px;
		border: 0;
		border-radius: var(--mantine-radius-sm);
		background: transparent;
		color: light-dark(var(--mantine-color-gray-7), var(--mantine-color-dark-1));
		font-size: var(--mantine-font-size-sm);
		font-weight: var(--mantine-font-weight-medium);
		cursor: pointer;
	}

	[data-design-tabs] :global([data-design-tabs-trigger][data-state='active']) {
		background: light-dark(var(--mantine-color-white), var(--mantine-color-dark-5));
		color: light-dark(var(--mantine-color-text), var(--mantine-color-white));
		box-shadow: var(--mantine-shadow-xs);
	}

	:global([data-mantine-color-scheme='dark'])
		[data-design-tabs]
		:global([data-design-tabs-trigger][data-state='active']) {
		box-shadow: none;
	}

	[data-design-tabs] :global([data-design-tabs-trigger]:focus-visible) {
		outline: var(--focus-ring-width) solid var(--mantine-primary-color-filled);
		outline-offset: var(--focus-ring-offset);
	}
</style>
