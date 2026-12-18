<script lang="ts">
	import IconMenu2 from '@tabler/icons-svelte-runes/icons/menu-2';
	import IconX from '@tabler/icons-svelte-runes/icons/x';
	import { trapTabKey } from '../../lib/helpers/focusTrap.js';
	import type { UnpluginIcon } from '../../lib/types/ui.js';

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

	let dialog = $state<HTMLDialogElement | null>(null);
	let navButton = $state<HTMLButtonElement | null>(null);
	let sectionButton = $state<HTMLButtonElement | null>(null);

	$effect(() => {
		const element = dialog;
		if (!element) return;
		if (open && !element.open) {
			element.show();
			element.querySelector<HTMLElement>('a[href], button')?.focus();
		} else if (!open && element.open) {
			element.close();
		}
	});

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

	function onDialogClose(): void {
		open = false;
		navButton?.focus();
	}

	function onBackdrop(): void {
		if (secondaryOpen) closeSecondary();
		else closeNavigation();
	}

	function onWindowKeydown(event: KeyboardEvent): void {
		if (event.key === 'Tab') {
			if (open && dialog) trapTabKey(event, dialog);
			return;
		}
		if (event.key !== 'Escape') return;
		if (secondaryOpen) closeSecondary();
		else if (open) closeNavigation();
	}
</script>

<svelte:window onkeydown={onWindowKeydown} />

<nav class="mobile-nav" aria-label="Primary">
	<button
		bind:this={navButton}
		type="button"
		class="mobile-nav-button"
		class:active={open}
		aria-label={open ? 'Close navigation' : 'Open navigation'}
		aria-expanded={open}
		aria-controls={dialogId}
		onclick={toggleNavigation}
	>
		{#if open}
			<IconX size={20} stroke={1.5} aria-hidden="true" />
		{:else}
			<IconMenu2 size={20} stroke={1.5} aria-hidden="true" />
		{/if}
		<span class="mobile-nav-label">{menuLabel}</span>
	</button>

	{#each barItems as item (item.id)}
		{@const Icon = item.icon}
		<a
			href={item.href}
			class="mobile-nav-button"
			class:active={item.active}
			aria-current={item.active ? 'page' : undefined}
			onclick={navigate}
		>
			{#if Icon}
				<Icon size={20} stroke={1.5} aria-hidden="true" />
			{/if}
			<span class="mobile-nav-label">{item.label}</span>
		</a>
	{/each}

	<button
		bind:this={sectionButton}
		type="button"
		class="mobile-nav-button"
		class:active={secondaryOpen}
		disabled={!hasSecondary}
		aria-label={secondaryOpen ? 'Close section menu' : 'Open section menu'}
		aria-expanded={secondaryOpen}
		aria-controls={secondaryId}
		onclick={toggleSecondary}
	>
		{#if secondaryOpen}
			<IconX size={20} stroke={1.5} aria-hidden="true" />
		{:else}
			<IconMenu2 size={20} stroke={1.5} aria-hidden="true" />
		{/if}
		<span class="mobile-nav-label">{sectionLabel}</span>
	</button>
</nav>

<button
	type="button"
	class="mobile-drawer-backdrop"
	aria-label={secondaryOpen ? 'Close section menu' : 'Close navigation'}
	hidden={!(open || secondaryOpen)}
	onclick={onBackdrop}
></button>

<dialog
	class="mobile-drawer"
	id={dialogId}
	aria-label={dialogLabel}
	bind:this={dialog}
	onclose={onDialogClose}
>
	<div class="mobile-drawer-sheet">
		<div class="mobile-drawer-nav">
			<div class="mobile-nav-grid">
				{#each items as item (item.id)}
					{@const Icon = item.icon}
					<a
						href={item.href}
						class="mobile-nav-button"
						class:active={item.active}
						aria-current={item.active ? 'page' : undefined}
						onclick={navigate}
					>
						{#if Icon}
							<Icon size={20} stroke={1.5} aria-hidden="true" />
						{/if}
						<span class="mobile-nav-label">{item.label}</span>
					</a>
				{/each}
			</div>
		</div>
	</div>
</dialog>

<style>
	.mobile-nav {
		position: relative;
		z-index: var(--z-index-shell);
		display: flex;
		flex: 0 0 auto;
		background: var(--color-bg-primary);
		padding-bottom: env(safe-area-inset-bottom);
	}

	.mobile-nav-button {
		display: flex;
		min-width: 0;
		min-height: var(--height-header);
		flex: 1;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--spacing-xs);
		padding: var(--spacing-xs);
		border: 0;
		background: transparent;
		color: var(--color-text-primary);
		font-size: var(--font-size-sm);
		text-decoration: none;
		cursor: pointer;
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
		width: var(--icon-size-default);
		height: var(--icon-size-default);
		stroke-width: var(--icon-stroke-width);
	}

	.mobile-nav-label {
		overflow: hidden;
		max-width: 100%;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.mobile-drawer-backdrop {
		position: fixed;
		inset: 0;
		z-index: var(--z-index-overlay);
		padding: 0;
		border: 0;
		background: var(--color-overlay);
	}

	.mobile-drawer {
		position: fixed;
		inset: auto 0 calc(var(--height-footer) + env(safe-area-inset-bottom, 0px));
		z-index: var(--z-index-drawer);
		width: 100%;
		max-width: 100%;
		max-height: calc(
			100dvh - var(--height-footer) - env(safe-area-inset-bottom, 0px) -
				var(--height-breadcrumbs)
		);
		margin: 0;
		padding: 0;
		border: 0;
		border-top: var(--border-default);
		background: var(--color-bg-primary);
		color: var(--color-text-primary);
	}

	.mobile-drawer-sheet {
		display: flex;
		max-height: calc(
			100dvh - var(--height-footer) - env(safe-area-inset-bottom, 0px) -
				var(--height-breadcrumbs)
		);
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
		line-height: 1.15;
		text-align: center;
		white-space: normal;
	}
</style>
