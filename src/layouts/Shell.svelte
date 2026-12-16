<script lang="ts">
	import type { Snippet } from "svelte";
	import Region from "./Region.svelte";

	type Variant = "dashboard" | "website" | "docs" | "marketing";

	type Props = {
		variant?: Variant | undefined;
		collapseEmpty?: boolean | undefined;
		header?: Snippet | undefined;
		banner?: Snippet | undefined;
		breadcrumbs?: Snippet | undefined;
		sidebar?: Snippet | undefined;
		main?: Snippet | undefined;
		toc?: Snippet | undefined;
		footer?: Snippet | undefined;
		mobileNav?: Snippet | undefined;
		overlays?: Snippet | undefined;
	};

	let {
		variant = "website",
		collapseEmpty = false,
		header,
		banner,
		breadcrumbs,
		sidebar,
		main,
		toc,
		footer,
		mobileNav,
		overlays,
	}: Props = $props();
</script>

<div
	class="shell"
	data-variant={variant}
	data-collapse-empty={collapseEmpty || undefined}
>
	<Region region="header" tag="header" has={Boolean(header)}>
		{@render header?.()}
	</Region>
	<Region region="banner" has={Boolean(banner)}>
		{@render banner?.()}
	</Region>
	<Region region="breadcrumbs" has={Boolean(breadcrumbs)}>
		{@render breadcrumbs?.()}
	</Region>
	<Region region="sidebar" tag="nav" has={Boolean(sidebar)}>
		{@render sidebar?.()}
	</Region>
	<Region region="main" tag="main" has={Boolean(main)}>
		{@render main?.()}
	</Region>
	<Region region="toc" tag="aside" has={Boolean(toc)}>
		{@render toc?.()}
	</Region>
	<Region region="footer" tag="footer" has={Boolean(footer)}>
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
	}

	.shell > :global([data-region="breadcrumbs"]) {
		grid-area: breadcrumbs;
	}

	.shell > :global([data-region="sidebar"]) {
		grid-area: sidebar;
	}

	.shell > :global([data-region="main"]) {
		grid-area: main;
	}

	.shell > :global([data-region="toc"]) {
		grid-area: toc;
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

	.shell > :global([data-region="sidebar"]) {
		border-right: var(--border-default);
	}

	.shell > :global([data-region="toc"]) {
		border-left: var(--border-default);
	}

	.shell > :global([data-region="footer"]) {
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
	.shell > :global([data-region="toc"]) {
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

	.shell[data-collapse-empty] > :global([data-region]:not([data-has])) {
		display: none;
	}

	@media (max-width: 1024px) {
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
				auto;
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas:
				"header"
				"main"
				"mobileNav";
		}

		.shell[data-variant="website"] > :global([data-region="sidebar"]),
		.shell[data-variant="website"] > :global([data-region="toc"]),
		.shell[data-variant="website"] > :global([data-region="banner"]),
		.shell[data-variant="website"] > :global([data-region="breadcrumbs"]),
		.shell[data-variant="website"] > :global([data-region="footer"]) {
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
