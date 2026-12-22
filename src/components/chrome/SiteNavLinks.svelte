<script lang="ts">
	import { isActive } from '../../lib/helpers/isActive.js';
	import type { WebsiteConfig } from '../../lib/types/configs.js';
	import type { DropdownMenuItem } from '../../lib/types/ui.js';
	import BurgerIcon from "@tabler/icons-svelte-runes/icons/menu-2";
	import DropdownMenu from "../../primitives/DropdownMenu.svelte";

	type Props = {
		config: WebsiteConfig;
		currentPath?: string | undefined;
	};

	const { config, currentPath = "" }: Props = $props();

	const menuItems = $derived<DropdownMenuItem[]>(
		config.site.header.links.map((item) => ({
			label: item.label,
			href: item.href,
			active: isActive(item.href, currentPath),
		})),
	);
</script>

{#snippet navLink(item: { href: string; label: string })}
	{const active = $derived(isActive(item.href, currentPath))}
	<a
		href={item.href}
		class="nav-link"
		data-active={active || undefined}
		aria-current={active ? "page" : undefined}
	>
		{item.label}
	</a>
{/snippet}

<div class="nav-links">
	{#each config.site.header.links as item (item.href)}
		{@render navLink(item)}
	{/each}
</div>

<div class="dropdown-menu">
	<DropdownMenu
		items={menuItems}
		triggerProps={{
			icon: BurgerIcon,
			label: "Menu",
			variant: "icon",
			hideLabel: true,
		}}
	/>
</div>

<style>
	.nav-links {
		display: flex;
		gap: var(--spacing-sm);
		@media screen and (max-width: 768px) {
			display: none;
		}
	}

	.nav-link {
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		text-decoration: none;
		color: var(--color-text-secondary);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-heading);
		font-size: var(--font-size-sm);
		&:hover {
			color: var(--color-text-primary);
		}
		&:focus-visible {
			border-color: var(--color-focus);
		}
	}

	.nav-link[data-active] {
		text-decoration: underline;
		color: var(--color-text-primary);
		text-decoration-thickness: 1.5px;
		text-underline-offset: 4px;
	}

	.dropdown-menu {
		position: relative;
		z-index: var(--z-index-raised);
		@media screen and (min-width: 769px) {
			display: none;
		}
	}
</style>
