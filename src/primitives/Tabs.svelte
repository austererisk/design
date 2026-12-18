<script lang="ts">
	import type { Snippet } from "svelte";
	import { Tabs as TabsPrimitive, type WithoutChildrenOrChild } from "bits-ui";
	import type { UnpluginIcon } from "../lib/types/ui.js";

	type Item = {
		value: string;
		label: string;
		disabled?: boolean | undefined;
		icon?: UnpluginIcon | undefined;
	};

	type Props = WithoutChildrenOrChild<TabsPrimitive.RootProps> & {
		items: Item[];
		value?: string | undefined;
		label: string;
		fullWidth?: boolean | undefined;
		content?: Snippet<[Item]> | undefined;
	};

	let {
		value = $bindable(""),
		ref = $bindable(null),
		items,
		label,
		fullWidth = true,
		content,
		...restProps
	}: Props = $props();

	// $derived ensures restProps updates propagate; assertion avoids TS "union type too complex"
	// eslint-disable-next-line @typescript-eslint/no-explicit-any -- bits-ui discriminated union
	const typedRestProps = $derived(restProps) as any;
</script>

<TabsPrimitive.Root
	bind:value
	bind:ref
	{...typedRestProps}
	data-tabs
	data-full-width={fullWidth}
>
	<TabsPrimitive.List aria-label={label} data-tabs-list>
		{#each items as item (item.value)}
			<TabsPrimitive.Trigger
				value={item.value}
				disabled={item.disabled}
				data-tabs-trigger
			>
				{#if item.icon}
					{@const Icon = item.icon}
					<Icon />
				{/if}
				{item.label}
			</TabsPrimitive.Trigger>
		{/each}
	</TabsPrimitive.List>

	{#each items as item (item.value)}
		<TabsPrimitive.Content value={item.value} data-tabs-content>
			{@render content?.(item)}
		</TabsPrimitive.Content>
	{/each}
</TabsPrimitive.Root>

<style>
	:global([data-tabs]) {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-md);
		min-width: 0;
	}

	:global([data-tabs-list]) {
		display: inline-grid;
		width: max-content;
		grid-auto-flow: column;
		grid-auto-columns: minmax(0, 1fr);
		padding: calc(var(--spacing-xs) * 0.5);
		border: var(--border-default);
		border-radius: var(--border-radius);
		background-color: var(--color-bg-secondary);
	}

	:global([data-tabs][data-full-width="true"] [data-tabs-list]) {
		width: 100%;
	}

	:global([data-tabs-list][data-orientation="vertical"]) {
		grid-auto-flow: row;
	}

	:global([data-tabs-trigger]) {
		all: unset;
		box-sizing: border-box;
		height: calc(var(--height-button) - var(--spacing-xs));
		min-width: 0;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--gap-button);
		padding: var(--padding-button);
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		color: var(--color-text-secondary);
		font-size: var(--font-size-button);
		font-weight: var(--font-weight-normal);
		cursor: pointer;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	:global([data-tabs-trigger]:not([data-state="active"]):hover) {
		color: var(--color-text-primary);
		background-color: var(--color-bg-hover);
	}

	:global([data-tabs-trigger]:focus-visible) {
		outline: 2px solid var(--color-focus);
		outline-offset: 2px;
		position: relative;
		z-index: var(--z-index-raised);
	}

	:global([data-tabs-trigger][data-state="active"]) {
		color: var(--color-text-primary);
		background-color: var(--color-bg-modal);
		border-color: var(--color-border);
		font-weight: var(--font-weight-medium);
	}

	:global([data-tabs-content]) {
		min-width: 0;
	}

	:global([data-tabs-content][hidden]) {
		display: none;
	}
</style>
