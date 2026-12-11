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
		display: flex;
		gap: var(--mantine-spacing-md);
		margin-bottom: var(--mantine-spacing-md);
		border-bottom: 1px solid var(--mantine-color-default-border);
	}

	[data-design-tabs] :global([data-design-tabs-trigger]) {
		margin-bottom: -1px;
		padding: var(--mantine-spacing-sm) 1px;
		border: 0;
		border-bottom: 2px solid transparent;
		background: transparent;
		color: var(--mantine-color-dimmed);
		font-size: var(--mantine-font-size-sm);
		font-weight: var(--mantine-font-weight-medium);
	}

	[data-design-tabs] :global([data-design-tabs-trigger]:hover) {
		color: var(--mantine-color-text);
	}

	[data-design-tabs] :global([data-design-tabs-trigger][data-state='active']) {
		color: var(--mantine-primary-color-filled);
		border-bottom-color: var(--mantine-primary-color-filled);
	}

	[data-design-tabs] :global([data-design-tabs-trigger]:focus-visible) {
		outline: var(--focus-ring-width) solid var(--mantine-primary-color-filled);
		outline-offset: var(--focus-ring-offset);
	}
</style>
