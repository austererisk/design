<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label: string;
		children: Snippet;
		footer?: Snippet;
	}

	let { label, children, footer }: Props = $props();
</script>

<nav class="sidebar" aria-label={label}>
	<div class="sidebar-main">
		{@render children?.()}
	</div>
	{#if footer}
		<div class="sidebar-footer">
			{@render footer?.()}
		</div>
	{/if}
</nav>

<style>
	.sidebar {
		display: flex;
		min-height: 0;
		height: 100%;
		flex-direction: column;
		background: var(--color-bg-primary);
	}

	.sidebar-main {
		min-height: 0;
		flex: 1;
		overflow: auto;
		padding: var(--spacing-sm);
	}

	.sidebar-footer {
		padding: var(--spacing-sm);
		border-top: var(--border-default);
	}
</style>
