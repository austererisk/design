<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="secondary-panel-content">
	{@render children()}
</div>

<style>
	.secondary-panel-content {
		display: flex;
		min-height: 100%;
		flex-direction: column;
		gap: var(--spacing-md);
		padding: var(--spacing-md);
	}
</style>
