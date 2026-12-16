<script lang="ts">
	import type { Component } from "svelte";
		import type { SearchIndexItem } from '../../lib/types/search.js';
	import { modals } from '../../lib/store/modals.svelte.js';
	import ButtonAction from "../../primitives/buttons/ButtonAction.svelte";
	import SearchModalBody from "./DocsSearchModalBody.svelte";
	import SearchIcon from "@tabler/icons-svelte-runes/icons/search";

	type Props = {
		searchIndex: SearchIndexItem[];
	};
	const { searchIndex }: Props = $props();

	function openSearch() {
		modals.open({
			title: "Search",
			hideCancel: true,
			confirmLabel: "Close",
			onConfirm: () => {},
			Body: SearchModalBody as Component<Record<string, unknown>>,
			bodyProps: { searchIndex },
		});
	}
</script>

{#if typeof window !== "undefined"}
	<ButtonAction label="search" onclick={openSearch} icon={SearchIcon} />
{/if}
