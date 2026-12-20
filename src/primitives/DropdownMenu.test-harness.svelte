<script lang="ts">
	import Dialog from "./dialog/Dialog.svelte";
	import DropdownMenu from "./DropdownMenu.svelte";

	let open = $state(true);
</script>

<Dialog bind:open={open} title="Test dialog">
	<DropdownMenu
		open
		triggerProps={{ label: "Actions", variant: "button" }}
		items={[{ label: "Edit" }]}
	/>
</Dialog>
