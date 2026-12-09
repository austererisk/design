<script lang="ts">
	import { Button as ButtonPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	type Variant = 'default' | 'primary' | 'destructive';

	interface Props extends Omit<HTMLButtonAttributes, 'class' | 'children'> {
		variant?: Variant;
		fullWidth?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		variant = 'default',
		fullWidth = false,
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
	data-variant={variant}
	data-full-width={fullWidth ? '' : undefined}
	data-disabled={disabled ? '' : undefined}
>
	{@render children()}
</ButtonPrimitive.Root>

<style>
	:global([data-button-root][data-variant]) {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: calc(var(--mantine-spacing-md) * 0.5);
		min-height: var(--control-height);
		padding: 0 calc(var(--mantine-spacing-md) * 1.125);
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-default);
		color: var(--mantine-color-default-color);
		font-family: inherit;
		font-size: var(--mantine-font-size-sm);
		font-weight: var(--mantine-font-weight-medium);
		line-height: 1;
		text-align: center;
		vertical-align: middle;
		cursor: pointer;
		user-select: none;
	}

	:global([data-button-root][data-variant]:hover:not([data-disabled])),
	:global([data-button-root][data-variant]:active:not([data-disabled])) {
		background: var(--mantine-color-default-hover);
	}

	:global([data-button-root][data-variant]:focus-visible) {
		outline: var(--focus-ring-width) solid var(--mantine-primary-color-filled);
		outline-offset: var(--focus-ring-offset);
	}

	:global([data-button-root][data-variant][data-disabled]) {
		border-color: transparent;
		background: var(--mantine-color-disabled);
		color: var(--mantine-color-disabled-color);
		cursor: not-allowed;
		opacity: 1;
	}

	:global([data-button-root][data-variant='primary']) {
		border-color: transparent;
		background: var(--mantine-primary-color-filled);
		color: var(--mantine-primary-color-contrast);
	}

	:global([data-button-root][data-variant='primary']:hover:not([data-disabled])),
	:global([data-button-root][data-variant='primary']:active:not([data-disabled])) {
		border-color: transparent;
		background: var(--mantine-primary-color-filled-hover);
	}

	:global([data-button-root][data-variant='destructive']) {
		border-color: transparent;
		background: var(--mantine-color-red-filled);
		color: var(--mantine-color-red-contrast);
	}

	:global([data-button-root][data-variant='destructive']:hover:not([data-disabled])) {
		border-color: transparent;
		background: var(--mantine-color-red-filled-hover);
	}

	:global([data-button-root][data-variant='destructive']:active:not([data-disabled])) {
		border-color: transparent;
		background: var(--mantine-color-red-9);
	}

	:global([data-button-root][data-variant][data-full-width]) {
		width: 100%;
	}
</style>
