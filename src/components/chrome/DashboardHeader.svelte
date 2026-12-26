<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<header class="dashboard-header">
	{@render children()}
</header>

<style>
	.dashboard-header {
		display: flex;
		height: 100%;
		min-width: 0;
		align-items: center;
		gap: var(--spacing-md);
		padding: 0 var(--spacing-md);
		background: var(--color-bg-primary);
	}

	@media screen and (max-width: 1024px) {
		.dashboard-header {
			gap: var(--spacing-sm);
			padding: 0 var(--spacing-sm);
		}
	}
</style>
