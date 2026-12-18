<script lang="ts">
	import NavLinks from "./MarketingNavLinks.svelte";
	import type { WebsiteConfig } from '../../lib/types/configs.js';

	type Props = {
		config: WebsiteConfig;
		currentPath?: string | undefined;
	};

	const { config, currentPath = "" }: Props = $props();
</script>

<header class="no-print">
	<div class="container header-content">
		<a
			href="/"
			aria-label={config.site.title}
			class="header-title-link"
		>
			<img src={config.site.header.logo} alt={config.site.title} />
			{#if config.site.header.showTitle}
				<h1>{config.site.title}</h1>
			{/if}
		</a>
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
		height: var(--height-header-website-marketing);
		z-index: var(--z-index-shell);
	}

	.header-content {
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	a,
	.header-title-link :global(img) {
		height: calc(var(--height-header-website-marketing) - 28px);
		width: auto;
		filter: none;
		color: var(--color-text-primary);
		display: flex;
		align-items: center;
		gap: var(--spacing-sm);
		text-decoration: none;
	}
</style>
