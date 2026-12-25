<script lang="ts">
	import MessageBlock from "./MessageBlock.svelte";
</script>

<MessageBlock severity="error" role="alert" title="Could not open" message="Try again.">
	{#snippet action()}
		<button type="button">Retry</button>
	{/snippet}
	{#snippet body()}
		<ul>
			<li>Team A</li>
			<li>Team B</li>
		</ul>
	{/snippet}
</MessageBlock>
