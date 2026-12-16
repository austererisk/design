<script lang="ts">
	import type { UnpluginIcon } from '../lib/types/ui.js';
	import { ToggleGroup, type WithoutChildrenOrChild } from "bits-ui";

	type Item = {
		value: string;
		label: string;
		disabled?: boolean | undefined;
		icon?: UnpluginIcon | undefined;
	};

	type Props = WithoutChildrenOrChild<ToggleGroup.RootProps> & {
		items: Item[];
		value: string;
		type?: "single" | "multiple" | undefined;
		fullWidth?: boolean | undefined;
	};

	let {
		value = $bindable(""),
		ref = $bindable(null),
		items,
		fullWidth = true,
		type = "single",
		...restProps
	}: Props = $props();

	// $derived ensures restProps updates propagate; assertion avoids TS "union type too complex"
	// eslint-disable-next-line @typescript-eslint/no-explicit-any -- bits-ui discriminated union
	const typedRestProps = $derived(restProps) as any;
</script>

<ToggleGroup.Root
	{type}
	bind:value
	bind:ref
	{...typedRestProps}
	data-button-group
	data-full-width={fullWidth}
>
	{#each items as item (item.value)}
		<ToggleGroup.Item
			value={item.value}
			disabled={item.disabled}
			data-button-group-item
			data-full-width={fullWidth}
		>
			{#if item.icon}
				{@const Icon = item.icon}
				<Icon />
			{/if}
			{item.label}
		</ToggleGroup.Item>
	{/each}
</ToggleGroup.Root>

<style>
	:global([data-button-group]) {
		display: inline-grid;
		width: max-content;
		grid-auto-flow: column;
		grid-auto-columns: 1fr;
	}

	:global([data-button-group][data-full-width="true"]) {
		width: 100%;
	}

	:global([data-button-group][data-orientation="vertical"]) {
		grid-auto-flow: row;
		grid-template-columns: 1fr;
	}

	:global([data-button-group-item]) {
		all: unset;
		box-sizing: border-box;
		height: var(--height-button);
		display: inline-flex;
		align-items: center;
		gap: var(--gap-button);
		padding: var(--padding-button);
		border: var(--border-default);
		font-size: var(--font-size-button);
		font-weight: var(--font-weight-normal);
		cursor: pointer;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		text-decoration: none;
		color: var(--color-text-primary);
		text-transform: capitalize;
	}

	:global([data-button-group]:not([data-orientation="vertical"])
			[data-button-group-item]
			+ [data-button-group-item]) {
		margin-inline-start: calc(-1 * var(--border-width));
	}

	:global([data-button-group]:not([data-orientation="vertical"])
			[data-button-group-item]:first-child) {
		border-start-start-radius: var(--border-radius);
		border-end-start-radius: var(--border-radius);
	}

	:global([data-button-group]:not([data-orientation="vertical"])
			[data-button-group-item]:last-child) {
		border-start-end-radius: var(--border-radius);
		border-end-end-radius: var(--border-radius);
	}

	:global([data-button-group][data-orientation="vertical"]
			[data-button-group-item]
			+ [data-button-group-item]) {
		margin-block-start: calc(-1 * var(--border-width));
	}

	:global([data-button-group][data-orientation="vertical"]
			[data-button-group-item]:first-child) {
		border-start-start-radius: var(--border-radius);
		border-start-end-radius: var(--border-radius);
	}

	:global([data-button-group][data-orientation="vertical"]
			[data-button-group-item]:last-child) {
		border-end-start-radius: var(--border-radius);
		border-end-end-radius: var(--border-radius);
	}

	:global([data-button-group-item][data-full-width="true"]) {
		width: 100%;
	}

	:global([data-button-group-item]:not([data-state="on"]):hover) {
		background-color: var(--color-bg-hover);
	}

	:global([data-button-group-item]:focus-visible) {
		outline: 2px solid var(--color-focus);
		outline-offset: 2px;
		z-index: 1;
	}

	:global([data-button-group-item][data-state="on"]) {
		position: relative;
		z-index: 1;
		color: var(--color-white);
		background-color: var(--color-primary);
		border-color: var(--color-primary);
		font-weight: var(--font-weight-bold);
	}
</style>
