<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DropdownMenu } from 'bits-ui';
	import IconChevronDown from '@tabler/icons-svelte-runes/icons/chevron-down';
	import type { ContextSwitcherItem } from '../lib/types/ui.js';
	import { getDialogPortalTarget } from '../lib/helpers/dialogPortalTarget.js';
	import { panelSlide } from '../lib/helpers/transitions.js';

	interface Props {
		items: ContextSwitcherItem[];
		activeId: string;
		label?: string | undefined;
		align?: 'start' | 'center' | 'end' | undefined;
		open?: boolean | undefined;
		onSelect: (item: ContextSwitcherItem) => void | Promise<void>;
		leading?: Snippet<[ContextSwitcherItem]> | undefined;
	}

	let {
		items,
		activeId,
		label,
		align = 'start',
		open = $bindable(false),
		onSelect,
		leading,
	}: Props = $props();

	const active = $derived(items.find((item) => item.id === activeId) ?? items[0] ?? null);
	const alternatives = $derived(items.filter((item) => item.id !== active?.id));
	const dialogPortalTarget = getDialogPortalTarget();
	const portalTarget = $derived(dialogPortalTarget?.() ?? undefined);

	function select(item: ContextSwitcherItem): void {
		open = false;
		void onSelect(item);
	}
</script>

{#snippet summary(item: ContextSwitcherItem, kind: 'trigger' | 'item')}
	<span
		class="context-switcher-summary"
		data-kind={kind}
		data-has-description={Boolean(item.description?.trim())}
		data-has-leading={Boolean(leading)}
	>
		{#if leading}
			<span class="context-switcher-leading" data-kind={kind} aria-hidden="true">
				{@render leading(item)}
			</span>
		{/if}
		<span class="context-switcher-copy" data-kind={kind}>
			<span class="context-switcher-name">{item.label}</span>
			{#if item.description?.trim()}
				<span class="context-switcher-description">{item.description.trim()}</span>
			{/if}
		</span>
	</span>
{/snippet}

{#if active}
	{#if alternatives.length === 0}
		<div class="context-switcher-static">
			{@render summary(active, 'trigger')}
		</div>
	{:else}
		<DropdownMenu.Root bind:open>
			<DropdownMenu.Trigger class="context-switcher-trigger" aria-label={label ?? active.label}>
				{@render summary(active, 'trigger')}
				<span class="context-switcher-indicator" aria-hidden="true">
					<IconChevronDown />
				</span>
			</DropdownMenu.Trigger>
			<DropdownMenu.Portal to={portalTarget}>
				<DropdownMenu.Content {align} forceMount>
					{#snippet child({ wrapperProps, props, open: menuOpen })}
						{#if menuOpen}
							<div {...wrapperProps}>
								<div {...props} class="context-switcher-menu" transition:panelSlide>
									<DropdownMenu.Group aria-label={label ?? active.label}>
										{#each alternatives as item (item.id)}
											<DropdownMenu.Item
												class="context-switcher-item"
												textValue={item.label}
												disabled={item.disabled ?? false}
												onSelect={() => select(item)}
											>
												{@render summary(item, 'item')}
											</DropdownMenu.Item>
										{/each}
									</DropdownMenu.Group>
								</div>
							</div>
						{/if}
					{/snippet}
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>
	{/if}
{/if}

<style>
	:global(.context-switcher-trigger[data-dropdown-menu-trigger]) {
		all: unset;
		box-sizing: border-box;
		display: inline-flex;
		align-items: center;
		width: calc(var(--width-drawer) - 2 * var(--spacing-sm) - var(--border-width));
		min-width: 0;
		height: var(--height-header);
		max-height: 100%;
		margin: 0;
		margin-inline-start: calc(var(--spacing-sm) + var(--border-width));
		padding-block: var(--spacing-xs);
		padding-inline: var(--spacing-sm);
		border: 0;
		border-radius: var(--border-radius);
		background: transparent;
		color: var(--color-text-primary);
		font: inherit;
		cursor: pointer;
		outline: none;
	}

	:global(.context-switcher-trigger[data-dropdown-menu-trigger]:hover),
	:global(.context-switcher-trigger[data-dropdown-menu-trigger]:focus-visible),
	:global(.context-switcher-trigger[data-dropdown-menu-trigger][data-state='open']) {
		background: var(--color-bg-hover);
	}

	.context-switcher-static {
		display: inline-flex;
		box-sizing: border-box;
		align-items: center;
		width: calc(var(--width-drawer) - 2 * var(--spacing-sm) - var(--border-width));
		min-width: 0;
		height: var(--height-header);
		max-height: 100%;
		margin-inline-start: calc(var(--spacing-sm) + var(--border-width));
		padding-block: var(--spacing-xs);
		padding-inline: var(--spacing-sm);
		color: var(--color-text-primary);
	}

	.context-switcher-indicator {
		display: inline-flex;
		flex: 0 0 auto;
		align-items: center;
		justify-content: center;
		align-self: center;
		margin-inline-start: var(--spacing-xs);
		color: var(--color-text-secondary);
		line-height: 0;
	}

	.context-switcher-summary {
		display: grid;
		flex: 1 1 auto;
		grid-template-columns: auto minmax(0, 1fr);
		align-items: stretch;
		gap: var(--spacing-sm);
		min-width: 0;
	}

	.context-switcher-summary[data-has-leading='false'] {
		grid-template-columns: minmax(0, 1fr);
	}

	.context-switcher-summary[data-kind='item'] {
		align-items: center;
	}

	.context-switcher-leading {
		display: inline-flex;
		flex: 0 0 auto;
		align-items: center;
		justify-content: center;
		line-height: 0;
	}

	.context-switcher-leading[data-kind='trigger'] {
		width: calc(var(--height-header) - var(--spacing-md));
		height: calc(var(--height-header) - var(--spacing-md));
	}

	.context-switcher-summary[data-kind='trigger'][data-has-description='true']
		.context-switcher-leading {
		width: auto;
		height: auto;
		aspect-ratio: 1;
		align-self: stretch;
		justify-self: start;
	}

	.context-switcher-leading[data-kind='item'] {
		width: calc(var(--height-menu-item) * 0.75);
		height: calc(var(--height-menu-item) * 0.75);
	}

	.context-switcher-copy {
		display: flex;
		flex-direction: column;
		min-width: 0;
		text-align: start;
	}

	.context-switcher-name,
	.context-switcher-description {
		overflow: hidden;
		line-height: var(--line-height-truncate);
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.context-switcher-name {
		color: var(--color-text-primary);
		font-weight: var(--font-weight-medium);
	}

	.context-switcher-copy[data-kind='trigger'] .context-switcher-name {
		font-size: var(--font-size-lg);
	}

	.context-switcher-copy[data-kind='item'] .context-switcher-name {
		font-size: var(--font-size-md);
	}

	.context-switcher-summary[data-kind='trigger'] {
		align-items: center;
	}

	.context-switcher-summary[data-kind='trigger'][data-has-description='true'] {
		align-items: stretch;
	}

	.context-switcher-description {
		color: var(--color-text-secondary);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-normal);
		margin-top: calc(var(--spacing-xs) * -0.5);
	}

	.context-switcher-menu[data-dropdown-menu-content] {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		align-items: stretch;
		width: calc(var(--width-drawer) - 2 * var(--spacing-sm) - var(--border-width));
		min-width: calc(var(--width-drawer) - 2 * var(--spacing-sm) - var(--border-width));
		max-width: calc(var(--width-drawer) - 2 * var(--spacing-sm) - var(--border-width));
		max-height: min(18rem, var(--bits-floating-available-height, 18rem));
		padding: var(--spacing-xs);
		border: var(--border-default);
		border-radius: var(--border-radius);
		background-color: var(--color-bg-modal);
		color: var(--color-text-primary);
		overflow-y: auto;
		text-align: start;
		z-index: var(--z-index-dropdown);
	}

	:global([data-bits-floating-content-wrapper]:has(.context-switcher-menu)) {
		width: calc(var(--width-drawer) - 2 * var(--spacing-sm) - var(--border-width)) !important;
		min-width: calc(var(--width-drawer) - 2 * var(--spacing-sm) - var(--border-width)) !important;
		max-width: calc(var(--width-drawer) - 2 * var(--spacing-sm) - var(--border-width)) !important;
	}

	:global(.context-switcher-item[data-dropdown-menu-item]) {
		all: unset;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		justify-content: flex-start;
		width: 100%;
		min-height: var(--height-menu-item);
		padding: var(--spacing-xs) var(--spacing-sm);
		border: 0;
		border-radius: var(--border-radius);
		color: var(--color-text-primary);
		cursor: pointer;
		font-size: var(--font-size-md);
		outline: none;
		text-align: start;
	}

	:global(.context-switcher-item[data-dropdown-menu-item]:hover),
	:global(.context-switcher-item[data-dropdown-menu-item][data-highlighted]) {
		background-color: var(--color-bg-hover);
	}

	:global(.context-switcher-item[data-dropdown-menu-item]:focus-visible) {
		outline: none;
	}

	:global(.context-switcher-item[data-dropdown-menu-item][data-disabled]) {
		cursor: not-allowed;
		opacity: var(--opacity-disabled);
	}

	:global(.context-switcher-item[data-dropdown-menu-item][data-disabled]:hover),
	:global(.context-switcher-item[data-dropdown-menu-item][data-disabled][data-highlighted]) {
		background-color: transparent;
	}
</style>
