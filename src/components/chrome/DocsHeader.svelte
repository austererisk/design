<script lang="ts">
	import type { WebsiteConfig } from '../../lib/types/configs.js';
	import HeaderLogo from "./HeaderLogo.svelte";
	import ThemeToggle from "./ThemeToggleAction.svelte";
	import MenuIcon from "@tabler/icons-svelte-runes/icons/menu-2";
	import ButtonAction from "../../primitives/buttons/ButtonAction.svelte";
	import Button from "../../primitives/buttons/Button.svelte";
	import type { SearchIndexItem } from '../../lib/types/search.js';
	import ButtonTextLink from "../../primitives/buttons/ButtonTextLink.svelte";
	import { sanitizeSvgMarkup } from "../safeSvg.js";
	import DocsSearch from "./DocsSearch.svelte";

	type Props = {
		config: WebsiteConfig;
		searchIndex?: SearchIndexItem[] | undefined;
		drawerOpen?: boolean | undefined;
		onDrawerOpenChange?: ((open: boolean) => void) | undefined;
	};

	const {
		config,
		searchIndex = [],
		drawerOpen = false,
		onDrawerOpenChange,
	}: Props = $props();

	const toggleDrawer = () => {
		onDrawerOpenChange?.(!drawerOpen);
	};
</script>

<header class="no-print">
	<div class="header-content">
		<div class="header-content-logo-box">
			<HeaderLogo config={config} />
		</div>

		<div class="h-stack-md">
			{#if config.site.header.links}
				{#each config.site.header.links as link (link.href)}
					<ButtonTextLink
						href={link.href}
						download={link.download ? "" : undefined}
						>{link.label}</ButtonTextLink
					>
				{/each}
			{/if}
			<DocsSearch {searchIndex} />
			{#if config.site.header.buttons}
				{#each config.site.header.buttons as button (button.href)}
					{const safeIcon = $derived(sanitizeSvgMarkup(button.icon))}
					<Button
						label={button.label}
						href={button.href}
						download={button.download ? "" : undefined}
						svg={safeIcon}
						iconOnly={Boolean(safeIcon)}
						variant="default"
					/>
				{/each}
			{/if}

			<ThemeToggle />
			<div class="hide-until-lg">
				<ButtonAction
					label={drawerOpen ? "Close menu" : "Open menu"}
					icon={MenuIcon}
					variant="transparent"
					aria-expanded={drawerOpen}
					aria-controls="docs-drawer"
					onclick={() => toggleDrawer()}
				/>
			</div>
		</div>
	</div>
</header>

<style>
	header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		height: var(--height-header-website);
		padding: 0 var(--spacing-md);
		grid-area: header;
		width: 100%;
		z-index: var(--z-index-shell);

		/* Mobile */
		@media screen and (max-width: 768px) {
			width: 100vw;
		}
	}

	.header-content {
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.header-content-logo-box {
		display: flex;
		align-items: center;
		gap: var(--spacing-md);
		text-decoration: none;
	}
</style>
