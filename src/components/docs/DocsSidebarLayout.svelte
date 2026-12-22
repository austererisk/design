<script lang="ts">
	import type { Snippet } from "svelte";
	import MenuItems from "../MenuItems.svelte";
	import NavLink from "../../primitives/buttons/NavLink.svelte";

	type Props = {
		links: readonly { href: string; label: string }[];
		/** Current pathname, used for the active NavLink and the content remount key. */
		currentPath: string;
		/** Small label above the list (e.g. "Legal"). */
		heading?: string | undefined;
		/** Accessible name for the nav landmark. */
		navLabel?: string | undefined;
		children: Snippet;
	};

	const {
		links,
		currentPath,
		heading,
		navLabel = "Documentation",
		children,
	}: Props = $props();
</script>

<div class="docs-layout">
	<nav class="docs-layout-sidebar v-stack-sm" aria-label={navLabel}>
		{#if heading}
			<p class="docs-nav-heading">{heading}</p>
		{/if}
		<MenuItems>
			{#each links as link (link.href)}
				<NavLink href={link.href} label={link.label} {currentPath} />
			{/each}
		</MenuItems>
	</nav>
	{#key currentPath}
		<div class="docs-layout-doc v-stack-sm full-width">
			{@render children()}
		</div>
	{/key}
</div>

<style>
	.docs-layout {
		display: flex;
		gap: var(--spacing-2xl);

		@media screen and (max-width: 768px) {
			flex-direction: column;
		}
	}

	.docs-layout-sidebar {
		width: var(--width-drawer);
		background-color: var(--color-bg-secondary);
		padding: var(--spacing-md);

		/* Stacked layout: the drawer width would leave dead space beside the
		   nav at phone widths, so fill the content column instead. */
		@media screen and (max-width: 768px) {
			width: 100%;
		}
	}

	.docs-nav-heading {
		margin: 0;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-semibold);
		color: var(--color-text-secondary);
	}
</style>
