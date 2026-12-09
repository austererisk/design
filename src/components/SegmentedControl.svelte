<script lang="ts">
	import { ToggleGroup } from 'bits-ui';

	interface Item {
		value: string;
		label: string;
	}

	interface Props {
		items: Item[];
		value: string;
		label: string;
		onValueChange: (value: string) => void;
	}

	let { items, value, label, onValueChange }: Props = $props();
</script>

<div data-segmented-control>
	<ToggleGroup.Root type="single" {value} {onValueChange} aria-label={label}>
		{#each items as item (item.value)}
			<ToggleGroup.Item value={item.value} data-segmented-item>
				{item.label}
			</ToggleGroup.Item>
		{/each}
	</ToggleGroup.Root>
</div>

<style>
	[data-segmented-control] :global([data-toggle-group-root]) {
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: minmax(0, 1fr);
		gap: 0;
		padding: calc(var(--mantine-spacing-md) * 0.25);
		border-radius: var(--mantine-radius-md);
		background: light-dark(var(--mantine-color-gray-1), var(--mantine-color-dark-8));
	}

	[data-segmented-control] :global([data-segmented-item]) {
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

	[data-segmented-control] :global([data-segmented-item][data-state='on']) {
		background: light-dark(var(--mantine-color-white), var(--mantine-color-dark-5));
		color: light-dark(var(--mantine-color-text), var(--mantine-color-white));
		box-shadow: var(--mantine-shadow-xs);
	}

	:global([data-mantine-color-scheme='dark'])
		[data-segmented-control]
		:global([data-segmented-item][data-state='on']) {
		box-shadow: none;
	}
</style>
