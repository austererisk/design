<script lang="ts">
	import type { Snippet } from "svelte";
	import type { WebsiteConfig } from '../../lib/types/configs.js';
	import type { SearchIndexItem } from '../../lib/types/search.js';
	import type { Breadcrumb } from '../../lib/types/ui.js';
	import Shell from "../Shell.svelte";
	import Breadcrumbs from "../../components/chrome/Breadcrumbs.svelte";
	import DocsDrawer from "../../components/chrome/DocsDrawer.svelte";
	import DocsHeader from "../../components/chrome/DocsHeader.svelte";
	import DocsNavbar from "../../components/chrome/DocsNavbar.svelte";

	type Props = {
		children: Snippet;
		config: WebsiteConfig;
		searchIndex?: SearchIndexItem[] | undefined;
		breadcrumbItems?: Breadcrumb[] | undefined;
		currentPath?: string | undefined;
	};

	const {
		children,
		config,
		searchIndex = [],
		breadcrumbItems,
		currentPath = "",
	}: Props = $props();

	let drawerOpen = $state(false);
</script>

<Shell variant="docs">
	{#snippet header()}
		<DocsHeader
			{config}
			{searchIndex}
			{drawerOpen}
			onDrawerOpenChange={(open) => {
				drawerOpen = open;
			}}
		/>
	{/snippet}

	{#snippet breadcrumbs()}
		<Breadcrumbs items={breadcrumbItems ?? []} />
	{/snippet}

	{#snippet sidebar()}
		<DocsNavbar {config} {currentPath} />
	{/snippet}

	{#snippet main()}
		<div class="docs-content">
			{@render children()}
		</div>
	{/snippet}

	{#snippet overlays()}
		<DocsDrawer
			{config}
			open={drawerOpen}
			onClose={() => {
				drawerOpen = false;
			}}
			{currentPath}
		/>
		{#if typeof window !== "undefined"}
			{#await import("../../components/Modal.svelte") then { default: Modal }}
				<Modal />
			{/await}
		{/if}
	{/snippet}
</Shell>
