<script lang="ts">
	let {
		error,
		id,
		role
	}: {
		error?: string | null | undefined;
		id?: string | undefined;
		role?: 'alert' | 'status' | undefined;
	} = $props();
</script>

{#if error}
	<span class="error" {id} {role}>{error}</span>
{/if}

<style>
	.error {
		color: var(--color-text-error);
		font-size: var(--font-size-sm);
	}
</style>
