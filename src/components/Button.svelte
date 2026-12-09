<script lang="ts">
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
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const classes = $derived(
		['button', variant, fullWidth ? 'full' : '', className].filter(Boolean).join(' ')
	);
</script>

<button class={classes} {type} {...rest}>
	{@render children()}
</button>

<style>
	.button {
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

	.button:hover:not(:disabled),
	.button:active:not(:disabled) {
		background: var(--mantine-color-default-hover);
	}

	.button:focus-visible {
		outline: var(--focus-ring-width) solid var(--mantine-primary-color-filled);
		outline-offset: var(--focus-ring-offset);
	}

	.button:disabled {
		border-color: transparent;
		background: var(--mantine-color-disabled);
		color: var(--mantine-color-disabled-color);
		cursor: not-allowed;
		opacity: 1;
	}

	.primary {
		border-color: transparent;
		background: var(--mantine-primary-color-filled);
		color: var(--mantine-primary-color-contrast);
	}

	.primary:hover:not(:disabled),
	.primary:active:not(:disabled) {
		border-color: transparent;
		background: var(--mantine-primary-color-filled-hover);
	}

	.destructive {
		border-color: transparent;
		background: var(--mantine-color-red-filled);
		color: var(--mantine-primary-color-contrast);
	}

	.destructive:hover:not(:disabled) {
		border-color: transparent;
		background: var(--mantine-color-red-filled-hover);
	}

	.destructive:active:not(:disabled) {
		border-color: transparent;
		background: var(--mantine-color-red-9);
	}

	.full {
		width: 100%;
	}
</style>
