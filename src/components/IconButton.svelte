<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends Omit<HTMLButtonAttributes, 'class' | 'children'> {
		label: string;
		class?: string;
		children: Snippet;
	}

	let { label, class: className = '', children, ...rest }: Props = $props();

	const classes = $derived(['icon-button', className].filter(Boolean).join(' '));
</script>

<button type="button" class={classes} aria-label={label} {...rest}>
	{@render children()}
</button>

<style>
	.icon-button {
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

	.icon-button:hover:not(:disabled),
	.icon-button:active:not(:disabled) {
		background: var(--mantine-color-default-hover);
	}

	.icon-button:focus-visible {
		outline: var(--focus-ring-width) solid var(--mantine-primary-color-filled);
		outline-offset: var(--focus-ring-offset);
	}

	.icon-button:disabled {
		border-color: transparent;
		background: var(--mantine-color-disabled);
		color: var(--mantine-color-disabled-color);
		cursor: not-allowed;
		opacity: 1;
	}

	.icon-button :global(svg) {
		width: var(--icon-size-button);
		height: var(--icon-size-button);
	}

	@media (max-width: 47.99em) {
		.icon-button {
			width: var(--touch-target-min);
			height: var(--touch-target-min);
		}
	}
</style>
