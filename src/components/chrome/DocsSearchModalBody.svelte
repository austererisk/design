<script lang="ts">
	import { searchDebounceDuration } from '../../lib/constants/ui.js';
	import Tag from "../Tag.svelte";
	import type { SearchIndexItem } from '../../lib/types/search.js';
	import Fuse from "fuse.js";
	import { Debounced } from "runed";
	import type { Attachment } from "svelte/attachments";

	type Props = {
		searchIndex: SearchIndexItem[];
		onClose?: (() => void) | undefined;
	};

	const { searchIndex, onClose }: Props = $props();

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
	const effectiveQuery = $derived(debounced.current.trim());

	const results = $derived(
		!fuse || !effectiveQuery
			? []
			: fuse.search(effectiveQuery).map((result) => result.item),
	);

	const autofocus: Attachment<HTMLElement> = (node) => {
		node.focus();
	};

	function reset() {
		searchQuery = "";
		onClose?.();
	}
</script>

<div class="v-stack-md">
	<label for="docs-search-input" class="visually-hidden">Search</label>
	<input
		id="docs-search-input"
		type="text"
		class={["text-field", "search-input"]}
		bind:value={searchQuery}
		placeholder="Search…"
		autocomplete="off"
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
	{:else if effectiveQuery.length > 0}
		<div class="no-results">No results found</div>
	{/if}
</div>

<style>
	.search-results {
		max-height: 400px;
		overflow-y: auto;
	}

	.search-result-item {
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		text-decoration: none;
		padding: var(--spacing-xs) var(--spacing-sm);
		&:focus-visible {
			border-color: var(--color-focus);
		}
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
