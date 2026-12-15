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
		width: var(--control-height);
		height: var(--control-height);
		padding: 0;
		border: 0;
		border-radius: var(--radius);
		background: transparent;
		color: var(--color-fg);
		cursor: pointer;
		transition: var(--transition);
	}

	:global([data-button-root][data-icon-button]:hover:not(:disabled):not([data-disabled])) {
		background: var(--color-hover);
	}

	:global([data-button-root][data-icon-button]:active:not(:disabled):not([data-disabled])) {
		background: var(--color-active);
	}

	:global([data-button-root][data-icon-button] svg) {
		width: var(--icon-size);
		height: var(--icon-size);
	}
</style>
