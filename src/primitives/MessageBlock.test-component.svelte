<script lang="ts">
	import MessageBlock from "./MessageBlock.svelte";
	import Button from "./buttons/Button.svelte";
</script>

<MessageBlock
	severity="error"
	role="alert"
	title="Could not open"
	message="Try again."
	details={"team-url\nrequest failed"}
>
	{#snippet action()}
		<Button label="Retry" variant="primary" severity="success" />
	{/snippet}
	{#snippet body()}
		<ul>
			<li>Team A</li>
			<li>Team B</li>
		</ul>
	{/snippet}
</MessageBlock>
