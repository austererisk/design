<script lang="ts">
	import { isActive } from '../../lib/helpers/isActive.js';
	import type { WebsiteConfig } from '../../lib/types/configs.js';
	import BurgerIcon from "@tabler/icons-svelte-runes/icons/menu-2";
	import { tooltip } from "../../lib/helpers/tooltip.svelte.js";

	type Props = {
		config: WebsiteConfig;
		currentPath?: string | undefined;
	};

	const { config, currentPath = "" }: Props = $props();

	let menuVisible = $state(false);
	let menuContainer = $state<HTMLDivElement>();
	let menuButton = $state<HTMLButtonElement>();

	function closeMenu(restoreFocus = false) {
		menuVisible = false;
		if (restoreFocus) menuButton?.focus();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key !== "Escape" || !menuVisible) return;
		closeMenu(true);
	}

	function handlePointerDown(event: PointerEvent) {
		if (!menuVisible) return;
		const target = event.target;
		if (!(target instanceof Node)) return;
		if (menuContainer?.contains(target)) return;
		closeMenu();
	}

	$effect(() => {
		if (!menuVisible) return;
		window.addEventListener("pointerdown", handlePointerDown, true);
		return () => {
			window.removeEventListener("pointerdown", handlePointerDown, true);
		};
	});
</script>

<svelte:window onkeydown={handleKeydown} />

{#snippet navLink(item: { href: string; label: string }, onclick?: () => void)}
	{@const active = isActive(item.href, currentPath)}
	<a
		href={item.href}
		class="nav-link"
		data-active={active || undefined}
		aria-current={active ? "page" : undefined}
		onclick={onclick || undefined}
	>
		{item.label}
	</a>
{/snippet}

<div class="nav-links">
	{#each config.site.header.links as item (item.href)}
		{@render navLink(item)}
	{/each}
</div>

<div class="dropdown-menu" bind:this={menuContainer}>
	<button
		type="button"
		onclick={() => (menuVisible = !menuVisible)}
		class="menu-button"
		bind:this={menuButton}
		aria-expanded={menuVisible}
		aria-label="Menu"
		{@attach tooltip("Menu")}
	>
		<BurgerIcon />
	</button>

	{#if menuVisible}
		<div class="dropdown-menu-content">
			{#each config.site.header.links as item (item.href)}
				{@render navLink(item, () => closeMenu())}
			{/each}
		</div>
	{/if}
</div>

<style>
	.nav-links {
		display: flex;
		gap: var(--spacing-sm);
		@media (max-width: 768px) {
			display: none;
		}
	}

	.nav-link {
		text-decoration: none;
		color: var(--color-text-secondary);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-heading);
		font-size: var(--font-size-sm);
		&:hover {
			color: var(--color-text-primary);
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
		@media (min-width: 769px) {
			display: none;
		}
	}

	.dropdown-menu-content {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-lg);
		position: absolute;
		top: 100%;
		right: 0;
		background-color: var(--color-bg-modal);
		padding: var(--spacing-md) var(--spacing-lg);
		z-index: var(--z-index-dropdown);
		border: var(--border-default);
		border-radius: var(--border-radius);
	}

	button.menu-button {
		all: unset;
		box-sizing: border-box;
		cursor: pointer;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: var(--height-button);
		min-height: var(--height-button);
		&:hover {
			opacity: var(--opacity-hover);
		}
		&:focus-visible {
			outline: 2px solid var(--color-focus);
			outline-offset: 2px;
		}
	}
</style>
