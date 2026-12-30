<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		flushStart?: boolean | undefined;
	}

	let { children, flushStart = false }: Props = $props();
</script>

<header class="dashboard-header" data-flush-start={flushStart ? 'true' : undefined}>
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

	.dashboard-header[data-flush-start='true'] {
		padding: 0 var(--spacing-md) 0 0;
	}

	@media screen and (max-width: 1024px) {
		.dashboard-header {
			gap: var(--spacing-sm);
			padding: 0 var(--spacing-sm);
		}

		.dashboard-header[data-flush-start='true'] {
			padding: 0 var(--spacing-sm) 0 0;
		}
	}
</style>
