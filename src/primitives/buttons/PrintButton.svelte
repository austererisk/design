<script lang="ts">
	import PrintIcon from "@tabler/icons-svelte-runes/icons/printer";
	import Button from "./Button.svelte";

	type Props = {
		title: string;
	};
	const { title }: Props = $props();

	const print = () => {
		const previousTitle = document.title;
		document.title = title;
		window.print();
		document.title = previousTitle;
	};
</script>

<Button
	class="no-print"
	variant="default"
	onclick={print}
	label="Print/PDF"
	icon={PrintIcon}
/>
