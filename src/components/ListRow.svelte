<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	interface Props extends HTMLAttributes<HTMLElement> {
		as?: 'li' | 'div' | 'article';
		align?: 'center' | 'start';
		class?: string;
		actions?: Snippet;
		children: Snippet;
	}

	let { as = 'li', align = 'center', class: className, actions, children, ...rest }: Props = $props();
</script>

<svelte:element this={as} class={['list-row', className]} data-align={align} {...rest}>
	<div class="list-row-content">
		{@render children()}
	</div>
	{#if actions}
		<div class="list-row-actions">
			{@render actions()}
		</div>
	{/if}
</svelte:element>

<style>
	.list-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--spacing-sm);
		padding: var(--spacing-xs) 0;
		min-width: 0;
	}

	.list-row[data-align="start"] {
		align-items: flex-start;
	}

	.list-row-content {
		flex: 1 1 12rem;
		min-width: 0;
	}

	.list-row-actions {
		display: flex;
		flex-wrap: wrap;
		flex: 0 0 auto;
		align-items: center;
		gap: var(--spacing-xs);
	}
</style>
