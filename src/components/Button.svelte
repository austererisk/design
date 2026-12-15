<script lang="ts">
	import { Button as ButtonPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	type Variant = 'secondary' | 'primary' | 'destructive';

	interface Props extends Omit<HTMLButtonAttributes, 'class' | 'children'> {
		variant?: Variant;
		fullWidth?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		variant = 'secondary',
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
		gap: var(--space-2);
		min-height: var(--control-height);
		padding: 0 var(--space-3);
		border: 0;
		border-radius: var(--radius);
		background: transparent;
		color: var(--color-fg);
		font-family: inherit;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		line-height: 1;
		text-align: center;
		vertical-align: middle;
		cursor: pointer;
		user-select: none;
		transition: var(--transition);
	}

	:global([data-button-root][data-variant]:hover:not(:disabled):not([data-disabled])) {
		background: var(--color-hover);
	}

	:global([data-button-root][data-variant]:active:not(:disabled):not([data-disabled])) {
		background: var(--color-active);
	}

	:global([data-button-root][data-variant='primary']) {
		border: var(--border);
	}

	:global([data-button-root][data-variant='destructive']) {
		border: var(--border);
		background: var(--color-fg);
		color: var(--color-bg);
	}

	:global([data-button-root][data-variant='destructive']:hover:not(:disabled):not([data-disabled])),
	:global([data-button-root][data-variant='destructive']:active:not(:disabled):not([data-disabled])) {
		background: var(--color-fg);
		opacity: 0.85;
	}

	:global([data-button-root][data-variant][data-full-width]) {
		width: 100%;
	}
</style>
