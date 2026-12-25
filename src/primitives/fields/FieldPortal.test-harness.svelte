<script lang="ts">
	import Dialog from "../dialog/Dialog.svelte";
	import SelectField from "./SelectField.svelte";
	import ComboboxField from "./ComboboxField.svelte";

	let open = $state(true);
	const items = [
		{ value: "alpha", label: "Alpha" },
		{ value: "beta", label: "Beta" }
	];
</script>

<Dialog bind:open title="Fields" description="Portal test">
	<SelectField name="select" {items} open={true} aria-label="Select item" />
	<ComboboxField
		type="single"
		{items}
		open={true}
		inputProps={{ "aria-label": "Combobox item" }}
	/>
</Dialog>
