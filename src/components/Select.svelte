<script lang="ts">
	import { Label as LabelPrimitive, Select as SelectPrimitive } from 'bits-ui';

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
			<svg
				data-design-select-chevron
				viewBox="0 0 15 15"
				width="15"
				height="15"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				aria-hidden="true"
			>
				<path d="M4 6l3.5 3.5L11 6" />
			</svg>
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
		gap: calc(var(--mantine-spacing-md) * 0.5);
		font-size: var(--mantine-font-size-sm);
	}

	:global([data-design-select-label]) {
		font-weight: var(--mantine-font-weight-medium);
	}

	:global([data-design-select-trigger]) {
		display: flex;
		width: 100%;
		min-height: var(--control-height);
		align-items: center;
		justify-content: space-between;
		gap: calc(var(--mantine-spacing-md) * 0.5);
		padding: 0 var(--mantine-spacing-sm);
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-default);
		color: var(--mantine-color-text);
		font-family: inherit;
		font-size: max(1rem, 1em);
		font-weight: var(--mantine-font-weight-regular);
		text-align: left;
		cursor: pointer;
	}

	:global([data-design-select-trigger]:focus-visible) {
		border-color: var(--mantine-primary-color-filled);
		outline: var(--focus-ring-width) solid var(--mantine-primary-color-filled);
		outline-offset: var(--focus-ring-offset);
	}

	:global([data-design-select-trigger][aria-invalid='true']) {
		border-color: var(--mantine-color-red-text);
	}

	:global([data-design-select-trigger][data-disabled]) {
		background: var(--mantine-color-disabled);
		color: var(--mantine-color-disabled-color);
		cursor: not-allowed;
		opacity: 1;
	}

	:global([data-design-select-trigger] [data-select-value][data-placeholder]) {
		color: var(--mantine-color-dimmed);
	}

	:global([data-design-select-chevron]) {
		flex: 0 0 auto;
	}

	:global([data-design-select-content]) {
		z-index: var(--mantine-z-index-popover);
		min-width: 12rem;
		padding: calc(var(--mantine-spacing-md) * 0.25);
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-body);
		color: var(--mantine-color-text);
		box-shadow: var(--mantine-shadow-md);
	}

	:global([data-design-select-viewport]) {
		display: flex;
		flex-direction: column;
		max-height: min(320px, 60vh);
		overflow-y: auto;
	}

	:global([data-design-select-item]) {
		display: flex;
		align-items: center;
		padding: calc(var(--mantine-spacing-xs) / 1.5) var(--mantine-spacing-sm);
		border-radius: var(--mantine-radius-sm);
		font-size: var(--mantine-font-size-sm);
		cursor: pointer;
		user-select: none;
	}

	:global([data-design-select-item][data-highlighted]) {
		background: light-dark(var(--mantine-color-gray-1), var(--mantine-color-dark-4));
	}

	:global([data-design-select-item][data-selected]) {
		background: var(--mantine-primary-color-light);
		color: var(--mantine-primary-color-light-color);
	}

	:global([data-design-select-item][data-disabled]) {
		cursor: not-allowed;
		opacity: var(--opacity-disabled);
	}

	@media (max-width: 47.99em) {
		:global([data-design-select-item]) {
			min-height: var(--touch-target-min);
		}
	}
</style>
