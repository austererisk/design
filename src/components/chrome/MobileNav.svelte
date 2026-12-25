<script lang="ts">
	import IconDotsVertical from '@tabler/icons-svelte-runes/icons/dots-vertical';
	import IconMenu2 from '@tabler/icons-svelte-runes/icons/menu-2';
	import IconX from '@tabler/icons-svelte-runes/icons/x';
	import type { UnpluginIcon } from '../../lib/types/ui.js';
	import Drawer from "./Drawer.svelte";

	interface Item {
		id: string;
		label: string;
		href: string;
		icon?: UnpluginIcon;
		active?: boolean;
	}

	interface Props {
		items: Item[];
		dialogLabel: string;
		barItems?: Item[];
		open?: boolean;
		secondaryOpen?: boolean;
		hasSecondary?: boolean;
		secondaryId?: string;
		dialogId?: string;
		menuLabel?: string;
		sectionLabel?: string;
		onNavigate?: () => void;
	}

	let {
		items,
		dialogLabel,
		barItems = items.slice(0, 3),
		open = $bindable(false),
		secondaryOpen = $bindable(false),
		hasSecondary = false,
		secondaryId = 'mobile-secondary-panel',
		dialogId = 'mobile-nav-dialog',
		menuLabel = 'Menu',
		sectionLabel = 'Section',
		onNavigate
	}: Props = $props();

	const barItemIds = $derived(new Set(barItems.map((item) => item.id)));
	const drawerItems = $derived(items.filter((item) => !barItemIds.has(item.id)));

	let navButton = $state<HTMLButtonElement | null>(null);
	let sectionButton = $state<HTMLButtonElement | null>(null);

	function closeNavigation(): void {
		open = false;
		navButton?.focus();
	}

	function navigate(): void {
		open = false;
		onNavigate?.();
	}

	function closeSecondary(): void {
		secondaryOpen = false;
		sectionButton?.focus();
	}

	function toggleNavigation(): void {
		if (open) {
			closeNavigation();
			return;
		}
		secondaryOpen = false;
		open = true;
	}

	function toggleSecondary(): void {
		if (!hasSecondary) return;
		if (secondaryOpen) {
			closeSecondary();
			return;
		}
		open = false;
		secondaryOpen = true;
	}

	function onBackdrop(): void {
		if (secondaryOpen) closeSecondary();
		else closeNavigation();
	}

	function onWindowKeydown(event: KeyboardEvent): void {
		if (event.key !== 'Escape') return;
		if (secondaryOpen) closeSecondary();
	}
</script>

<svelte:window onkeydown={onWindowKeydown} />

<nav class="mobile-nav" aria-label="Primary">
	<button
		bind:this={navButton}
		type="button"
		class={["mobile-nav-button", open && "active"]}
		aria-label={open ? `Close ${menuLabel}` : `Open ${menuLabel}`}
		aria-expanded={open}
		aria-controls={dialogId}
		onclick={toggleNavigation}
	>
		{#if open}
			<IconX aria-hidden="true" />
		{:else}
			<IconMenu2 aria-hidden="true" />
		{/if}
		<span class="mobile-nav-label">{menuLabel}</span>
	</button>

	{#each barItems as item (item.id)}
		{const Icon = $derived(item.icon)}
		<a
			href={item.href}
			class={["mobile-nav-button", item.active && "active"]}
			aria-current={item.active ? 'page' : undefined}
			onclick={navigate}
		>
			{#if Icon}
				<Icon aria-hidden="true" />
			{/if}
			<span class="mobile-nav-label">{item.label}</span>
		</a>
	{/each}

	{#if hasSecondary}
		<button
			bind:this={sectionButton}
			type="button"
			class={["mobile-nav-button", secondaryOpen && "active"]}
			aria-label={secondaryOpen ? `Close ${sectionLabel}` : `Open ${sectionLabel}`}
			aria-expanded={secondaryOpen}
			aria-controls={secondaryId}
			onclick={toggleSecondary}
		>
			{#if secondaryOpen}
				<IconX aria-hidden="true" />
			{:else}
				<IconDotsVertical aria-hidden="true" />
			{/if}
		</button>
	{:else}
		<span class="mobile-nav-spacer" aria-hidden="true"></span>
	{/if}
</nav>

<button
	type="button"
	class="mobile-drawer-backdrop"
	aria-label={secondaryOpen ? `Close ${sectionLabel}` : `Close ${menuLabel}`}
	hidden={!(open || secondaryOpen)}
	onclick={onBackdrop}
></button>

<Drawer
	{open}
	id={dialogId}
	label={dialogLabel}
	variant="sheet"
	onClose={closeNavigation}
>
	<div class="mobile-drawer-sheet">
		<div class="mobile-drawer-nav">
			<div class="mobile-nav-grid">
				{#each drawerItems as item (item.id)}
					{const Icon = $derived(item.icon)}
					<a
						href={item.href}
						class={["mobile-nav-button", item.active && "active"]}
						aria-current={item.active ? 'page' : undefined}
						onclick={navigate}
					>
						{#if Icon}
							<Icon aria-hidden="true" />
						{/if}
						<span class="mobile-nav-label">{item.label}</span>
					</a>
				{/each}
			</div>
		</div>
	</div>
</Drawer>

<style>
	.mobile-nav {
		position: relative;
		z-index: var(--z-index-shell);
		display: flex;
		flex: 0 0 auto;
		box-sizing: border-box;
		height: 100%;
		background: var(--color-bg-primary);
		padding-bottom: env(safe-area-inset-bottom);
	}

	.mobile-nav-button,
	.mobile-nav-spacer {
		display: flex;
		min-width: 0;
		min-height: var(--height-header);
		flex: 1;
		padding: var(--spacing-xs);
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
	}

	.mobile-nav-button {
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--spacing-xs);
		background: transparent;
		color: var(--color-text-primary);
		font-size: var(--font-size-md);
		text-decoration: none;
		cursor: pointer;
	}

	.mobile-nav-button:focus-visible {
		border-color: var(--color-focus);
	}

	.mobile-nav-button:hover,
	.mobile-nav-button:active {
		background: var(--color-bg-hover);
		color: var(--color-text-primary);
	}

	.mobile-nav-button.active {
		border-radius: var(--border-radius);
		background: var(--color-bg-secondary);
		color: var(--color-text-primary);
	}

	.mobile-nav-button:disabled {
		cursor: not-allowed;
		opacity: var(--opacity-disabled);
	}

	.mobile-nav-button:disabled:hover {
		background: transparent;
	}

	.mobile-nav-button :global(svg) {
		width: calc(var(--icon-size-default) + 2px);
		height: calc(var(--icon-size-default) + 2px);
		stroke-width: var(--icon-stroke-width);
	}

	.mobile-nav-label {
		overflow: hidden;
		max-width: 100%;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: var(--font-size-sm);
	}

	.mobile-drawer-backdrop {
		position: fixed;
		inset: 0 0 calc(var(--height-footer) + env(safe-area-inset-bottom, 0px)) 0;
		z-index: var(--z-index-overlay);
		padding: 0;
		border: 0;
		background: var(--color-overlay);
	}

	.mobile-drawer-sheet {
		display: flex;
		max-height: var(--height-bottom-drawer);
		flex-direction: column;
		overflow: auto;
	}

	.mobile-drawer-nav {
		padding: var(--spacing-sm);
	}

	.mobile-nav-grid {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
	}

	.mobile-nav-grid .mobile-nav-label {
		line-height: var(--line-height-heading);
		text-align: center;
		white-space: normal;
	}
</style>
