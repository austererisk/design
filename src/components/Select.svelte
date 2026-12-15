<script lang="ts">
	import { Label as LabelPrimitive, Select as SelectPrimitive } from 'bits-ui';
	import IconChevronDown from '@tabler/icons-svelte-runes/icons/chevron-down';

	interface Item {
		value: string;
		label: string;
		disabled?: boolean;
	}

	interface Props {
		items: Item[];
		value?: string;
		label?: string;
		placeholder?: string;
		disabled?: boolean;
		invalid?: boolean;
		name?: string;
		id?: string;
		class?: string;
		onValueChange?: (value: string) => void;
	}

	const uid = $props.id();

	let {
		items,
		value = $bindable(''),
		label,
		placeholder = 'Select…',
		disabled = false,
		invalid = false,
		name,
		id = uid,
		class: className = '',
		onValueChange
	}: Props = $props();
</script>

<SelectPrimitive.Root
	type="single"
	bind:value
	{items}
	{disabled}
	{name}
	{onValueChange}
>
	<div data-design-select class={className || undefined}>
		{#if label}
			<LabelPrimitive.Root data-design-select-label="" for={id}>
				{label}
			</LabelPrimitive.Root>
		{/if}
		<SelectPrimitive.Trigger
			id={id}
			data-design-select-trigger=""
			aria-invalid={invalid ? 'true' : undefined}
		>
			<SelectPrimitive.Value {placeholder} />
			<IconChevronDown data-design-select-chevron stroke={1.5} aria-hidden="true" />
		</SelectPrimitive.Trigger>
	</div>
	<SelectPrimitive.Portal>
		<SelectPrimitive.Content data-design-select-content="" sideOffset={4}>
			<SelectPrimitive.Viewport data-design-select-viewport="">
				{#each items as item (item.value)}
					<SelectPrimitive.Item
						value={item.value}
						label={item.label}
						disabled={item.disabled}
						data-design-select-item=""
					>
						{item.label}
					</SelectPrimitive.Item>
				{/each}
			</SelectPrimitive.Viewport>
		</SelectPrimitive.Content>
	</SelectPrimitive.Portal>
</SelectPrimitive.Root>

<style>
	[data-design-select] {
		display: flex;
		width: 100%;
		flex-direction: column;
		gap: var(--space-1);
		font-size: var(--font-size-sm);
	}

	:global([data-design-select-label]) {
		font-weight: var(--font-weight-medium);
	}

	:global([data-design-select-trigger]) {
		display: flex;
		width: 100%;
		min-height: var(--control-height);
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		padding: 0 var(--space-2);
		border: var(--border);
		border-radius: var(--radius);
		background: var(--color-bg);
		color: var(--color-fg);
		font-family: inherit;
		font-size: max(var(--font-size-md), 1em);
		font-weight: var(--font-weight-regular);
		text-align: left;
		cursor: pointer;
		transition: var(--transition);
	}

	:global([data-design-select-trigger]:hover:not(:disabled):not([data-disabled])) {
		background: var(--color-hover);
	}

	:global([data-design-select-trigger] [data-select-value][data-placeholder]) {
		color: var(--color-muted);
	}

	:global([data-design-select-chevron]) {
		flex: 0 0 auto;
		width: var(--icon-size);
		height: var(--icon-size);
	}

	:global([data-design-select-content]) {
		z-index: var(--z-popover);
		min-width: 12rem;
		padding: var(--space-1);
		border: var(--border);
		border-radius: var(--radius);
		background: var(--color-bg);
		color: var(--color-fg);
	}

	:global([data-design-select-viewport]) {
		display: flex;
		flex-direction: column;
		max-height: min(320px, 60vh);
		overflow-y: auto;
	}

	:global([data-design-select-item]) {
		display: flex;
		min-height: var(--control-height);
		align-items: center;
		padding: 0 var(--space-2);
		border-radius: var(--radius);
		font-size: var(--font-size-sm);
		cursor: pointer;
		user-select: none;
		transition: var(--transition);
	}

	:global([data-design-select-item][data-highlighted]) {
		background: var(--color-hover);
	}

	:global([data-design-select-item][data-selected]) {
		background: var(--color-active);
		font-weight: var(--font-weight-medium);
	}
</style>
