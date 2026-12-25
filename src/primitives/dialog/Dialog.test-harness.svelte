<script lang="ts">
	import Dialog from "./Dialog.svelte";

	let { open = true }: { open?: boolean } = $props();
</script>

<Dialog bind:open title="Test dialog" description="Dialog description">
	{#snippet headerActions()}
		<button type="button">Header action</button>
	{/snippet}
	<input aria-label="First field" />
</Dialog>
