<script lang="ts">
	import type { UnpluginIcon } from '../lib/types/ui.js';
	import { ToggleGroup, type WithoutChildrenOrChild } from "bits-ui";

	type Item = {
		value: string;
		label: string;
		disabled?: boolean | undefined;
		icon?: UnpluginIcon | undefined;
	};

	type BaseProps = Omit<
		WithoutChildrenOrChild<ToggleGroup.RootProps>,
		"type" | "value" | "onValueChange"
	> & {
		items: Item[];
		fullWidth?: boolean | undefined;
	};

	type Props =
		| (BaseProps & {
				type?: "single" | undefined;
				value?: string | undefined;
				onValueChange?: ((value: string) => void) | undefined;
		  })
		| (BaseProps & {
				type: "multiple";
				value?: string[] | undefined;
				onValueChange?: ((value: string[]) => void) | undefined;
		  });

	let {
		value = $bindable(""),
		ref = $bindable(null),
		items,
		fullWidth = true,
		type = "single",
		onValueChange,
		...restProps
	}: Props = $props();
</script>

{#snippet itemsList()}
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
{/snippet}

{#if type === "multiple"}
	<ToggleGroup.Root
		type="multiple"
		value={Array.isArray(value) ? value : []}
		onValueChange={(next) => {
			value = next;
			if (typeof onValueChange === "function") {
				(onValueChange as (value: string[]) => void)(next);
			}
		}}
		bind:ref
		{...restProps}
		data-button-group
		data-full-width={fullWidth}
	>
		{@render itemsList()}
	</ToggleGroup.Root>
{:else}
	<ToggleGroup.Root
		type="single"
		value={typeof value === "string" ? value : ""}
		onValueChange={(next) => {
			value = next;
			if (typeof onValueChange === "function") {
				(onValueChange as (value: string) => void)(next);
			}
		}}
		bind:ref
		{...restProps}
		data-button-group
		data-full-width={fullWidth}
	>
		{@render itemsList()}
	</ToggleGroup.Root>
{/if}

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
		z-index: var(--z-index-raised);
	}

	:global([data-button-group-item][data-state="on"]) {
		position: relative;
		z-index: var(--z-index-raised);
		color: var(--color-white);
		background-color: var(--color-primary);
		border-color: var(--color-primary);
		font-weight: var(--font-weight-medium);
	}
</style>
