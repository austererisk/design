<script lang="ts">
	import HeaderLogo from "./HeaderLogo.svelte";
	import NavLinks from "./SiteNavLinks.svelte";
	import type { WebsiteConfig } from '../../lib/types/configs.js';

	type Props = {
		config: WebsiteConfig;
		currentPath?: string | undefined;
	};

	const { config, currentPath = "" }: Props = $props();
</script>

<header class="no-print">
	<div class="container header-content">
		<HeaderLogo {config} />
		{#if config.site.header.links.length > 0}
			<NavLinks {config} {currentPath} />
		{/if}
	</div>
</header>

<style>
	header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		background-color: var(--color-bg-secondary);
		height: var(--height-header-website);
		z-index: var(--z-index-shell);
	}

	.header-content {
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
</style>
