<script lang="ts">
	import type { SearchIndexItem } from '../../lib/types/search.js';
	import ButtonAction from "../../primitives/buttons/ButtonAction.svelte";
	import Dialog from "../../primitives/dialog/Dialog.svelte";
	import DocsSearchModalBody from "./DocsSearchModalBody.svelte";
	import SearchIcon from "@tabler/icons-svelte-runes/icons/search";
	import CloseIcon from "@tabler/icons-svelte-runes/icons/x";

	type Props = {
		searchIndex: SearchIndexItem[];
	};
	const { searchIndex }: Props = $props();

	let open = $state(false);
</script>

<ButtonAction label="Search" onclick={() => (open = true)} icon={SearchIcon} />

<Dialog bind:open title="Search">
	{#snippet headerActions()}
		<ButtonAction
			label="Close"
			icon={CloseIcon}
			variant="transparent"
			onclick={() => (open = false)}
		/>
	{/snippet}
	{#if open}
		<DocsSearchModalBody {searchIndex} onClose={() => (open = false)} />
	{/if}
</Dialog>
