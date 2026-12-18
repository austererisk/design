<script lang="ts">
	import type { Snippet } from "svelte";
	import type { WebsiteConfig } from '../../lib/types/configs.js';
	import Shell from "../Shell.svelte";
	import MarketingHeader from "../../components/chrome/MarketingHeader.svelte";
	import SiteFooter from "../../components/chrome/SiteFooter.svelte";

	type Props = {
		children: Snippet;
		config: WebsiteConfig;
		currentPath?: string | undefined;
	};

	const { children, config, currentPath = "" }: Props = $props();
</script>

<Shell variant="marketing" collapseEmpty>
	{#snippet header()}
		<MarketingHeader {config} {currentPath} />
	{/snippet}

	{#snippet main()}
		<div class="site-main container v-stack-2xl">
			{@render children()}
		</div>
	{/snippet}

	{#snippet footer()}
		<SiteFooter {config} />
	{/snippet}
</Shell>

<style>
	.site-main {
		padding-top: var(--spacing-2xl);
		padding-bottom: var(--spacing-2xl);
	}
</style>
