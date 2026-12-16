<script lang="ts">
	let { error }: { error?: string | null | undefined } = $props();
</script>

{#if error}
	<span class="error">{error}</span>
{/if}

<style>
	.error {
		color: var(--color-text-error);
		font-size: var(--font-size-xs);
	}
</style>
