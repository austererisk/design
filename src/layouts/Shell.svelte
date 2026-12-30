<script lang="ts">
	import type { Snippet } from "svelte";
	import IconGridDots from "@tabler/icons-svelte-runes/icons/grid-dots";
	import IconX from "@tabler/icons-svelte-runes/icons/x";
	import Region from "./Region.svelte";
	import Button from "../primitives/buttons/Button.svelte";
	import Dialog from "../primitives/dialog/Dialog.svelte";
	import { useMobileShell } from "../lib/helpers/mobileShell.svelte.js";

	type Variant = "dashboard" | "website" | "docs" | "marketing";

	type Props = {
		variant?: Variant | undefined;
		collapseEmpty?: boolean | undefined;
		header?: Snippet | undefined;
		banner?: Snippet | undefined;
		breadcrumbs?: Snippet | undefined;
		sidebar?: Snippet | undefined;
		secondary?: Snippet | undefined;
		main?: Snippet | undefined;
		toc?: Snippet | undefined;
		footer?: Snippet | undefined;
		mobileNav?: Snippet | undefined;
		overlays?: Snippet | undefined;
		secondaryLabel?: string | undefined;
		secondaryOpen?: boolean | undefined;
		secondaryOnClose?: (() => void) | undefined;
		secondaryId?: string | undefined;
		secondaryEnabled?: boolean | undefined;
	};

	let {
		variant = "website",
		collapseEmpty = false,
		header,
		banner,
		breadcrumbs,
		sidebar,
		secondary,
		main,
		toc,
		footer,
		mobileNav,
		overlays,
		secondaryLabel = "Section menu",
		secondaryOpen = $bindable(false),
		secondaryOnClose,
		secondaryId = "mobile-secondary-panel",
		secondaryEnabled = true,
	}: Props = $props();

	const showSecondary = $derived(Boolean(secondary) && secondaryEnabled);
	const mobileShell = useMobileShell();

	function closeSecondary(): void {
		if (secondaryOnClose) secondaryOnClose();
		else secondaryOpen = false;
	}
</script>

<div
	class="shell"
	data-variant={variant}
	data-collapse-empty={collapseEmpty || undefined}
	data-secondary={showSecondary ? "" : undefined}
	data-footer={footer ? "" : undefined}
	data-mobile-nav={mobileNav ? "" : undefined}
>
	<Region region="header" has={Boolean(header)}>
		{@render header?.()}
	</Region>
	<Region region="banner" has={Boolean(banner)}>
		{@render banner?.()}
	</Region>
	<Region region="breadcrumbs" has={Boolean(breadcrumbs)}>
		{@render breadcrumbs?.()}
	</Region>
	<Region region="sidebar" has={Boolean(sidebar)}>
		{@render sidebar?.()}
	</Region>
	{#if showSecondary && mobileShell()}
		<Dialog
			id={secondaryId}
			open={secondaryOpen}
			title={secondaryLabel}
			titleIcon={IconGridDots}
			class="shell-secondary-dialog"
			onCloseRequest={closeSecondary}
		>
			{#snippet headerActions()}
				<Button
					label={`Close ${secondaryLabel}`}
					icon={IconX}
					variant="transparent"
					iconOnly
					onclick={closeSecondary}
				/>
			{/snippet}
			{@render secondary?.()}
		</Dialog>
	{:else}
		<Region
			region="secondary"
			tag="aside"
			has={showSecondary}
			id={secondaryId}
			label={secondaryLabel}
			open={secondaryOpen}
		>
			{@render secondary?.()}
		</Region>
	{/if}
	<Region region="main" tag="main" has={Boolean(main)}>
		{@render main?.()}
	</Region>
	<Region region="toc" tag="aside" has={Boolean(toc)}>
		{@render toc?.()}
	</Region>
	<Region region="footer" has={Boolean(footer)}>
		{@render footer?.()}
	</Region>
	<div class="shell-mobile-nav" data-region="mobileNav" data-has={mobileNav ? "" : undefined}>
		{@render mobileNav?.()}
	</div>
	<div class="shell-overlays" data-region="overlays" data-has={overlays ? "" : undefined}>
		{@render overlays?.()}
	</div>
</div>

<style>
	.shell {
		--shell-toc-width: 16rem;
		position: fixed;
		inset: 0;
		display: grid;
		min-width: 0;
		min-height: 0;
		box-sizing: border-box;
		overflow: hidden;
		/* No outer border; internal separators live on one adjoining side. */
		background: var(--color-bg-primary);
	}

	.shell > :global([data-region="header"]) {
		grid-area: header;
	}

	.shell > :global([data-region="banner"]) {
		grid-area: banner;
		view-transition-name: app-banner;
	}

	.shell > :global([data-region="breadcrumbs"]) {
		grid-area: breadcrumbs;
		view-transition-name: app-breadcrumbs;
	}

	.shell > :global([data-region="sidebar"]) {
		grid-area: sidebar;
	}

	.shell > :global([data-region="secondary"]) {
		grid-area: secondary;
		view-transition-name: app-secondary;
	}

	.shell > :global([data-region="main"]) {
		grid-area: main;
		view-transition-name: app-main;
	}

	.shell > :global([data-region="toc"]) {
		grid-area: toc;
		view-transition-name: app-toc;
	}

	.shell > :global([data-region="footer"]) {
		grid-area: footer;
	}

	.shell > :global([data-region="mobileNav"]) {
		grid-area: mobileNav;
	}

	.shell > :global([data-region]) {
		min-width: 0;
		min-height: 0;
		box-sizing: border-box;
		border: none;
		background: var(--color-bg-primary);
	}

	/* Internal separators: only one side of each shared edge draws a border. */
	.shell > :global([data-region="header"]),
	.shell > :global([data-region="banner"]),
	.shell > :global([data-region="breadcrumbs"]) {
		border-bottom: var(--border-default);
	}

	.shell > :global([data-region="sidebar"]),
	.shell > :global([data-region="secondary"]) {
		border-right: var(--border-default);
	}

	.shell > :global([data-region="toc"]) {
		border-left: var(--border-default);
	}

	.shell > :global([data-region="footer"]),
	.shell > :global([data-region="mobileNav"]) {
		border-top: var(--border-default);
	}

	.shell > :global([data-region="overlays"]) {
		background: transparent;
	}

	.shell > :global([data-region="header"]),
	.shell > :global([data-region="footer"]),
	.shell > :global([data-region="banner"]) {
		overflow: hidden;
	}

	.shell > :global([data-region="main"]),
	.shell > :global([data-region="toc"]),
	.shell > :global([data-region="secondary"]) {
		overflow: auto;
	}

	.shell > :global([data-region="sidebar"]) {
		overflow-x: hidden;
		overflow-y: auto;
	}

	.shell-mobile-nav {
		display: none;
		min-width: 0;
		min-height: 0;
		box-sizing: border-box;
		border: none;
		border-top: var(--border-default);
		background: var(--color-bg-primary);
	}

	.shell-mobile-nav:has(:global(dialog.drawer-sheet[open])) {
		border-top-color: transparent;
	}

	:global(dialog.shell-secondary-dialog.dialog) {
		padding: var(--spacing-md);
	}

	:global(.shell-secondary-dialog .secondary-panel-content.secondary-panel-content) {
		padding: 0;
		min-height: 0;
	}

	.shell-overlays {
		position: fixed;
		inset: 0;
		z-index: var(--z-index-alert);
		pointer-events: none;
	}

	.shell[data-variant="dashboard"] {
		grid-template-rows:
			calc(var(--height-header) + env(safe-area-inset-top, 0px))
			var(--height-breadcrumbs)
			minmax(0, 1fr)
			calc(var(--height-footer) + env(safe-area-inset-bottom, 0px));
		grid-template-columns: var(--width-drawer) minmax(0, 1fr);
		grid-template-areas:
			"header header"
			"sidebar breadcrumbs"
			"sidebar main"
			"footer footer";
	}

	.shell[data-variant="dashboard"] > :global([data-region="banner"]),
	.shell[data-variant="dashboard"] > :global([data-region="toc"]) {
		display: none;
	}

	.shell[data-variant="dashboard"]:not([data-secondary]) > :global([data-region="secondary"]) {
		display: none;
	}

	.shell[data-variant="dashboard"][data-secondary] {
		grid-template-columns: var(--width-drawer) var(--width-drawer) minmax(0, 1fr);
		grid-template-areas:
			"header header header"
			"sidebar breadcrumbs breadcrumbs"
			"sidebar secondary main"
			"footer footer footer";
	}

	.shell[data-variant="website"] {
		grid-template-rows:
			var(--height-header-website)
			minmax(0, 1fr)
			auto;
		grid-template-columns: minmax(0, 1fr);
		grid-template-areas:
			"header"
			"main"
			"footer";
	}

	.shell[data-variant="website"] > :global([data-region="sidebar"]),
	.shell[data-variant="website"] > :global([data-region="toc"]),
	.shell[data-variant="website"] > :global([data-region="banner"]),
	.shell[data-variant="website"] > :global([data-region="breadcrumbs"]) {
		display: none;
	}

	.shell[data-variant="marketing"] {
		grid-template-rows:
			var(--height-header-website-marketing)
			auto
			minmax(0, 1fr)
			auto;
		grid-template-columns: minmax(0, 1fr);
		grid-template-areas:
			"header"
			"banner"
			"main"
			"footer";
	}

	.shell[data-variant="docs"] {
		grid-template-rows:
			var(--height-header-website)
			var(--height-breadcrumbs)
			minmax(0, 1fr);
		grid-template-columns: var(--width-drawer-docs) minmax(0, 1fr);
		grid-template-areas:
			"header header"
			"breadcrumbs breadcrumbs"
			"sidebar main";
	}

	.shell[data-variant="docs"] > :global([data-region="banner"]),
	.shell[data-variant="docs"] > :global([data-region="toc"]),
	.shell[data-variant="docs"] > :global([data-region="footer"]),
	.shell[data-variant="docs"] > :global([data-region="mobileNav"]) {
		display: none;
	}

	.shell[data-variant="marketing"] > :global([data-region="breadcrumbs"]),
	.shell[data-variant="marketing"] > :global([data-region="sidebar"]),
	.shell[data-variant="marketing"] > :global([data-region="toc"]) {
		display: none;
	}

	.shell[data-variant="website"] > :global([data-region="secondary"]),
	.shell[data-variant="marketing"] > :global([data-region="secondary"]),
	.shell[data-variant="docs"] > :global([data-region="secondary"]) {
		display: none;
	}

	.shell[data-collapse-empty] > :global([data-region]:not([data-has])) {
		display: none;
	}

	.shell[data-variant="website"][data-collapse-empty]:not(
			:has(> :global([data-region="header"][data-has]))
		) {
		grid-template-rows: minmax(0, 1fr) auto;
		grid-template-areas:
			"main"
			"footer";
	}

	@media screen and (max-width: 1024px) {
		.shell[data-variant="dashboard"] {
			grid-template-rows:
				calc(var(--height-header) + env(safe-area-inset-top, 0px))
				var(--height-breadcrumbs)
				minmax(0, 1fr)
				auto;
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas:
				"header"
				"breadcrumbs"
				"main"
				"mobileNav";
		}

		.shell[data-variant="dashboard"] > :global([data-region="sidebar"]),
		.shell[data-variant="dashboard"] > :global([data-region="footer"]) {
			display: none;
		}

		.shell[data-variant="website"] {
			grid-template-rows:
				var(--height-header-website)
				minmax(0, 1fr)
				auto
				auto;
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas:
				"header"
				"main"
				"footer"
				"mobileNav";
		}

		.shell[data-variant="website"] > :global([data-region="sidebar"]),
		.shell[data-variant="website"] > :global([data-region="toc"]),
		.shell[data-variant="website"] > :global([data-region="banner"]),
		.shell[data-variant="website"] > :global([data-region="breadcrumbs"]) {
			display: none;
		}

		.shell[data-variant="docs"] {
			grid-template-rows:
				var(--height-header-website)
				var(--height-breadcrumbs)
				minmax(0, 1fr);
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas:
				"header"
				"breadcrumbs"
				"main";
		}

		.shell[data-variant="docs"] > :global([data-region="sidebar"]) {
			display: none;
		}

		.shell[data-variant="dashboard"][data-secondary] {
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas:
				"header"
				"breadcrumbs"
				"main"
				"mobileNav";
		}

		.shell[data-variant="dashboard"][data-footer]:not([data-mobile-nav]) {
			grid-template-rows:
				calc(var(--height-header) + env(safe-area-inset-top, 0px))
				var(--height-breadcrumbs)
				minmax(0, 1fr)
				calc(var(--height-footer) + env(safe-area-inset-bottom, 0px));
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas:
				"header"
				"breadcrumbs"
				"main"
				"footer";
		}

		.shell[data-variant="dashboard"][data-footer]:not([data-mobile-nav])
			> :global([data-region="footer"]) {
			display: block;
		}

		.shell[data-variant="dashboard"]:not([data-mobile-nav])
			> :global([data-region="mobileNav"]) {
			display: none;
		}

		.shell > :global([data-region="secondary"]) {
			display: none;
		}

		.shell > :global([data-region="mobileNav"]) {
			display: block;
		}

		.shell-mobile-nav {
			display: block;
			overflow: auto;
		}

		/*
		 * BottomNav is fixed to the viewport edge, so its region has no
		 * intrinsic height. Reserve the tab-bar space in the grid anyway;
		 * otherwise the main row (and content that sizes itself from the
		 * viewport) extends underneath the nav and the last screenful cannot
		 * be scrolled into view.
		 */
		.shell-mobile-nav[data-has] {
			height: calc(
				var(--height-footer) + env(safe-area-inset-bottom, 0px)
			);
		}
	}
</style>
