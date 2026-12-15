<script lang="ts">
	import { Checkbox as CheckboxPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';

	type RootProps = ComponentProps<typeof CheckboxPrimitive.Root>;

	interface Props extends Omit<RootProps, 'class' | 'children'> {
		label?: string;
		class?: string;
	}

	const uid = $props.id();

	let {
		label = '',
		class: className = '',
		checked = $bindable(false),
		id = uid,
		...rest
	}: Props = $props();
</script>

{#snippet control()}
	<CheckboxPrimitive.Root
		bind:checked
		{id}
		{...rest}
		class={className || undefined}
		data-checkbox-root=""
	/>
{/snippet}

{#if label}
	<div data-checkbox-field>
		{@render control()}
		<label data-checkbox-label for={id}>{label}</label>
	</div>
{:else}
	{@render control()}
{/if}

<style>
	:global([data-checkbox-root]) {
		display: inline-grid;
		place-items: center;
		width: 20px;
		height: 20px;
		min-width: 20px;
		padding: 0;
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-sm);
		background: var(--mantine-color-default);
		color: var(--mantine-primary-color-contrast);
		cursor: pointer;
	}

	:global([data-checkbox-root]:hover:not([data-disabled])) {
		border-color: var(--mantine-primary-color-filled);
	}

	:global([data-checkbox-root]:focus-visible) {
		outline: var(--focus-ring-width) solid var(--mantine-primary-color-filled);
		outline-offset: var(--focus-ring-offset);
	}

	:global([data-checkbox-root][data-state='checked']),
	:global([data-checkbox-root][data-state='indeterminate']) {
		border-color: transparent;
		background: var(--mantine-primary-color-filled);
	}

	:global([data-checkbox-root][data-state='checked']::after) {
		content: '';
		width: 4px;
		height: 9px;
		border: solid currentColor;
		border-width: 0 2px 2px 0;
		transform: translateY(-1px) rotate(45deg);
	}

	:global([data-checkbox-root][data-state='indeterminate']::after) {
		content: '';
		width: 10px;
		height: 2px;
		background: currentColor;
	}

	:global([data-checkbox-root][data-disabled]) {
		background: var(--mantine-color-disabled);
		border-color: var(--mantine-color-disabled-border);
		color: var(--mantine-color-disabled-color);
		cursor: not-allowed;
		opacity: 1;
	}

	[data-checkbox-field] {
		display: flex;
		align-items: center;
		gap: calc(var(--mantine-spacing-md) * 0.5);
	}

	[data-checkbox-label] {
		cursor: pointer;
		font-size: var(--mantine-font-size-sm);
		font-weight: var(--mantine-font-weight-regular);
	}

	@media (max-width: 47.99em) {
		[data-checkbox-label] {
			min-height: var(--touch-target-min);
			display: flex;
			align-items: center;
		}
	}
</style>
