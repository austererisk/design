<script lang="ts">
	import type { WebsiteConfig } from '../../lib/types/configs.js';
	import { isActive } from '../../lib/helpers/isActive.js';
	import NavLinkBranch from "./DocsNavLinkBranch.svelte";

	type Props = {
		config: WebsiteConfig;
		onclick?: (() => void) | undefined;
		currentPath?: string | undefined;
		/**
		 * When true (e.g. in Drawer), cap width so links stay left of the fixed
		 * close button: 100vw − drawer padding − ButtonAction width.
		 */
		drawerLayout?: boolean | undefined;
	};

	const { config, onclick, currentPath = "", drawerLayout = false }: Props = $props();
</script>

<div class={["v-stack-sm", drawerLayout && "drawer-layout"]}>
	<a href="/" data-active={isActive("/", currentPath)} {onclick}>Home</a>
	{#if config.site.sidebar?.links}
		{#each config.site.sidebar.links as link (link.href)}
			<div class="v-stack">
				<NavLinkBranch {link} {onclick} {currentPath} />
			</div>
		{/each}
	{/if}
</div>

<style>
	.drawer-layout {
		box-sizing: border-box;
		width: 100%;
		max-width: calc(
			100vw - var(--spacing-md) - var(--spacing-md) - var(--height-button)
		);
	}

	a {
		box-sizing: border-box;
		text-decoration: none;
		color: var(--color-text-secondary);
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		padding: var(--padding-navlink);
		height: var(--height-navlink);
		line-height: var(--height-navlink);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		min-width: 0;
		&[data-active="true"] {
			background-color: var(--color-bg-action);
			color: var(--color-text-primary);
		}
		&:hover {
			background-color: var(--color-bg-action);
		}
	}
</style>
