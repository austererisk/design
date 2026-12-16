<script lang="ts">
		import { searchDebounceDuration } from '../../lib/constants/ui.js';
	import Tag from "../Tag.svelte";
	import type { SearchIndexItem } from '../../lib/types/search.js';
	import { modals } from '../../lib/store/modals.svelte.js';
	import Fuse from "fuse.js";
	import { Debounced } from "runed";
	import type { Attachment } from "svelte/attachments";

	type Props = {
		searchIndex: SearchIndexItem[];
	};

	const { searchIndex }: Props = $props();

	let searchQuery = $state("");

	const fuse = $derived(
		typeof window !== "undefined"
			? new Fuse(searchIndex, {
					keys: ["title", "description", "content"],
					threshold: 0.4,
					includeScore: true,
				})
			: null,
	);

	const debounced = new Debounced(() => searchQuery, searchDebounceDuration);

	const results = $derived(
		!fuse || !debounced.current.trim()
			? []
			: fuse.search(debounced.current.trim()).map((result) => result.item),
	);

	const autofocus: Attachment<HTMLElement> = (node) => {
		node.focus();
	};

	function reset() {
		searchQuery = "";
		modals.close();
	}
</script>

{#if typeof window !== "undefined"}
	<div class="v-stack-md">
		<input
			type="text"
			class={["text-field", "search-input"]}
			bind:value={searchQuery}
			placeholder="Search…"
			{@attach autofocus}
		/>
		{#if results.length > 0}
			<div class={["search-results", "v-stack-xs"]}>
				{#each results as result (result.id)}
					<a
						href={result.href}
						class="search-result-item"
						onclick={reset}
					>
						<span>{result.title}</span>
						{#if result.description}
							<Tag label={result.description} />
						{/if}
						{#if result.parentTitle}
							<Tag label={result.parentTitle} />
						{/if}
					</a>
				{/each}
			</div>
		{:else if searchQuery.length > 0}
			<div class="no-results">No results found</div>
		{/if}
	</div>
{:else}
	<p>Search is only available in the browser.</p>
{/if}

<style>
	.search-results {
		max-height: 400px;
		overflow-y: auto;
	}

	.search-result-item {
		text-decoration: none;
		padding: var(--spacing-xs) var(--spacing-sm);
		transition: background-color 0.1s ease-in-out;
	}

	a.search-result-item:hover {
		background-color: var(--color-bg-hover);
	}

	.no-results {
		padding: var(--spacing-md);
		text-align: center;
		color: var(--color-text-secondary);
	}

	input {
		all: unset;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		gap: var(--spacing-sm);
		font-family: var(--font-family);
		font-size: var(--font-size-md);
		height: var(--height-field);
		border: var(--border-default);
		border-radius: var(--border-radius);
		padding: var(--padding-field);
		width: 100%;
	}
</style>
