<script lang="ts">
	import type { Snippet } from "svelte";
	import type { WebsiteConfig } from '../../lib/types/configs.js';
	import Shell from "../Shell.svelte";
	import SiteFooter from "../../components/chrome/SiteFooter.svelte";
	import WebsiteHeader from "../../components/chrome/WebsiteHeader.svelte";

	type Props = {
		children: Snippet;
		config: WebsiteConfig;
		currentPath?: string | undefined;
	};

	const { children, config, currentPath = "" }: Props = $props();
</script>

<Shell variant="website" collapseEmpty>
	{#snippet header()}
		<WebsiteHeader {config} {currentPath} />
	{/snippet}

	{#snippet main()}
		<div class="main-column" id="main-content" tabindex="-1">
			<div class="site-main container v-stack-2xl">
				{@render children()}
			</div>
		</div>
	{/snippet}

	{#snippet footer()}
		<SiteFooter {config} />
	{/snippet}
</Shell>

<style>
	.main-column {
		display: flex;
		flex-direction: column;
		min-height: 100%;
	}

	.main-column:focus-visible {
		outline: 2px solid var(--color-focus);
		outline-offset: -2px;
	}

	.site-main {
		flex: 1 0 auto;
		padding-top: var(--spacing-2xl);
		padding-bottom: var(--spacing-2xl);
	}
</style>
