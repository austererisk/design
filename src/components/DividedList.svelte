<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	interface Props extends HTMLAttributes<HTMLElement> {
		as?: 'ul' | 'ol' | 'div';
		variant?: 'divided' | 'bordered';
		children: Snippet;
	}

	let { as = 'ul', variant = 'divided', children, ...rest }: Props = $props();
</script>

<svelte:element this={as} class="divided-list" data-variant={variant} {...rest}>
	{@render children()}
</svelte:element>

<style>
	.divided-list {
		display: flex;
		flex-direction: column;
		margin: 0;
		padding: 0;
		list-style: none;
		min-width: 0;
	}

	.divided-list[data-variant="bordered"] {
		gap: var(--spacing-sm);
	}

	.divided-list[data-variant="divided"] > :global(.list-row + .list-row) {
		border-top: var(--border-default);
	}

	.divided-list[data-variant="bordered"] > :global(.list-row) {
		padding: var(--spacing-sm);
		border: var(--border-default);
		border-radius: var(--border-radius);
	}
</style>
