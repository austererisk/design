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
		padding: var(--space-1);
		border: var(--border);
		border-radius: var(--radius);
		background: var(--color-bg);
	}

	[data-segmented-control] :global([data-segmented-item]) {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: var(--control-height);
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

	[data-segmented-control] :global([data-segmented-item]:hover) {
		background: var(--color-hover);
		color: var(--color-fg);
	}

	[data-segmented-control] :global([data-segmented-item][data-state='on']) {
		background: var(--color-fg);
		color: var(--color-bg);
	}
</style>
