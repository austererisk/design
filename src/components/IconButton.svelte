<script lang="ts">
	import { Button as ButtonPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends Omit<HTMLButtonAttributes, 'class' | 'children'> {
		label: string;
		class?: string;
		children: Snippet;
	}

	let {
		label,
		type = 'button',
		disabled = false,
		class: className = '',
		children,
		...rest
	}: Props = $props();
</script>

<ButtonPrimitive.Root
	{...rest}
	{type}
	{disabled}
	class={className || undefined}
	aria-label={label}
	data-icon-button=""
	data-disabled={disabled ? '' : undefined}
>
	{@render children()}
</ButtonPrimitive.Root>

<style>
	:global([data-button-root][data-icon-button]) {
		display: inline-grid;
		place-items: center;
		width: 28px;
		height: 28px;
		padding: 0;
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-default);
		color: var(--mantine-color-default-color);
		cursor: pointer;
	}

	:global([data-button-root][data-icon-button]:hover:not([data-disabled])),
	:global([data-button-root][data-icon-button]:active:not([data-disabled])) {
		background: var(--mantine-color-default-hover);
	}

	:global([data-button-root][data-icon-button]:focus-visible) {
		outline: var(--focus-ring-width) solid var(--mantine-primary-color-filled);
		outline-offset: var(--focus-ring-offset);
	}

	:global([data-button-root][data-icon-button][data-disabled]) {
		border-color: transparent;
		background: var(--mantine-color-disabled);
		color: var(--mantine-color-disabled-color);
		cursor: not-allowed;
		opacity: 1;
	}

	:global([data-button-root][data-icon-button] svg) {
		width: var(--icon-size-button);
		height: var(--icon-size-button);
	}

	@media (max-width: 47.99em) {
		:global([data-button-root][data-icon-button]) {
			width: var(--touch-target-min);
			height: var(--touch-target-min);
		}
	}
</style>
