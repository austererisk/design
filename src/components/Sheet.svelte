<script lang="ts">
	import { Dialog } from 'bits-ui';
	import type { ComponentProps, Snippet } from 'svelte';

	type ContentProps = ComponentProps<typeof Dialog.Content>;

	interface Props {
		open?: boolean;
		title: string;
		description?: string;
		side?: 'right' | 'bottom';
		escapeKeydownBehavior?: ContentProps['escapeKeydownBehavior'];
		interactOutsideBehavior?: ContentProps['interactOutsideBehavior'];
		class?: string;
		actions?: Snippet;
		onClose?: () => void;
		children: Snippet;
	}

	let {
		open = $bindable(false),
		title,
		description = '',
		side = 'right',
		escapeKeydownBehavior = 'close',
		interactOutsideBehavior = 'close',
		class: className = '',
		actions,
		onClose,
		children
	}: Props = $props();
</script>

<Dialog.Root
	bind:open
	onOpenChangeComplete={(next) => {
		if (!next) onClose?.();
	}}
>
	<Dialog.Portal>
		<Dialog.Overlay data-design-sheet-overlay="" />
		<Dialog.Content
			data-design-sheet-content=""
			data-side={side}
			class={className || undefined}
			{escapeKeydownBehavior}
			{interactOutsideBehavior}
		>
			<header data-design-sheet-header="">
				<div data-design-sheet-heading="">
					<Dialog.Title data-design-sheet-title="">{title}</Dialog.Title>
					{#if description}
						<Dialog.Description data-design-sheet-description="">
							{description}
						</Dialog.Description>
					{/if}
				</div>
				{#if actions}
					<div data-design-sheet-actions="">
						{@render actions()}
					</div>
				{/if}
			</header>
			{@render children()}
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>

<style>
	:global([data-design-sheet-overlay]) {
		position: fixed;
		inset: 0;
		z-index: var(--z-modal);
		background: var(--color-overlay);
	}

	:global([data-design-sheet-overlay][data-state='open']) {
		animation: design-sheet-overlay-in var(--duration) var(--ease);
	}

	:global([data-design-sheet-content]) {
		position: fixed;
		z-index: calc(var(--z-modal) + 1);
		display: flex;
		flex-direction: column;
		overflow: auto;
		border: var(--border);
		background: var(--color-bg);
		color: var(--color-fg);
	}

	:global([data-design-sheet-content][data-side='right']) {
		inset: 0 0 0 auto;
		width: min(520px, 100vw);
		max-width: 100vw;
		height: 100dvh;
		max-height: 100dvh;
	}

	:global([data-design-sheet-content][data-side='bottom']) {
		inset: auto 0 0;
		width: 100%;
		max-height: 85dvh;
	}

	:global([data-design-sheet-content][data-side='right'][data-state='open']) {
		animation: design-sheet-in-right var(--duration) var(--ease);
	}

	:global([data-design-sheet-content][data-side='bottom'][data-state='open']) {
		animation: design-sheet-in-bottom var(--duration) var(--ease);
	}

	:global([data-design-sheet-header]) {
		position: sticky;
		top: 0;
		z-index: 1;
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--space-3);
		padding: var(--space-3);
		border-bottom: var(--border);
		background: var(--color-bg);
	}

	:global([data-design-sheet-heading]) {
		display: flex;
		min-width: 0;
		flex-direction: column;
		gap: var(--space-1);
	}

	:global([data-design-sheet-title]) {
		overflow-wrap: anywhere;
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-medium);
	}

	:global([data-design-sheet-description]) {
		color: var(--color-muted);
		font-size: var(--font-size-sm);
	}

	@keyframes design-sheet-overlay-in {
		from {
			opacity: 0;
		}
	}

	@keyframes design-sheet-in-right {
		from {
			transform: translateX(100%);
		}
	}

	@keyframes design-sheet-in-bottom {
		from {
			transform: translateY(100%);
		}
	}
</style>
