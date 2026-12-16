<script lang="ts">
	import type { Snippet } from "svelte";

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="settings-page">
	{@render children()}
</div>

<style>
	.settings-page {
		box-sizing: border-box;
		display: flex;
		width: 100%;
		flex-direction: column;
		gap: var(--spacing-md);
		padding: var(--spacing-lg);
	}
</style>
