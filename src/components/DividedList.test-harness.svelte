<script lang="ts">
	import DividedList from "./DividedList.svelte";
	import ListRow from "./ListRow.svelte";

	interface Props {
		variant?: "divided" | "bordered";
	}
	let { variant = "divided" }: Props = $props();
</script>

<DividedList {variant}>
	<ListRow>
		{#snippet actions()}
			<button type="button">Edit</button>
		{/snippet}
		<span>First</span>
	</ListRow>
	<ListRow>
		{#snippet actions()}
			<button type="button">Delete</button>
		{/snippet}
		<span>Second</span>
	</ListRow>
</DividedList>
