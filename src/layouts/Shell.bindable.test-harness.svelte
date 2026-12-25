<script lang="ts">
	import Shell from './Shell.svelte';

	let open = $state(false);
</script>

<button type="button" onclick={() => (open = true)}>Open section</button>
<Shell variant="dashboard" secondaryId="test-secondary" bind:secondaryOpen={open}>
	{#snippet secondary()}
		<a href="#first">First</a>
		<button type="button">Second</button>
	{/snippet}
</Shell>
