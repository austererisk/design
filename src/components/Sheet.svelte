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
		z-index: var(--mantine-z-index-modal);
		background: rgb(0 0 0 / 60%);
	}

	:global([data-design-sheet-overlay][data-state='open']) {
		animation: design-sheet-overlay-in var(--duration-base) var(--ease-standard);
	}

	:global([data-design-sheet-content]) {
		position: fixed;
		z-index: calc(var(--mantine-z-index-modal) + 1);
		display: flex;
		flex-direction: column;
		overflow: auto;
		border: 1px solid var(--mantine-color-default-border);
		background: var(--mantine-color-body);
		color: var(--mantine-color-text);
	}

	:global([data-design-sheet-content][data-side='right']) {
		inset: 0 0 0 auto;
		width: min(520px, 100vw);
		max-width: 100vw;
		height: 100dvh;
		max-height: 100dvh;
		border-left-width: 0;
	}

	:global([data-design-sheet-content][data-side='bottom']) {
		inset: auto 0 0;
		width: 100%;
		max-height: 85dvh;
		border-top-width: 0;
	}

	:global([data-design-sheet-content][data-side='right'][data-state='open']) {
		animation: design-sheet-in-right var(--duration-base) var(--ease-standard);
	}

	:global([data-design-sheet-content][data-side='bottom'][data-state='open']) {
		animation: design-sheet-in-bottom var(--duration-base) var(--ease-standard);
	}

	:global([data-design-sheet-content]:focus-visible) {
		outline: var(--focus-ring-width) solid var(--mantine-primary-color-filled);
		outline-offset: var(--focus-ring-offset);
	}

	:global([data-design-sheet-header]) {
		position: sticky;
		top: 0;
		z-index: 1;
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--mantine-spacing-md);
		padding: var(--mantine-spacing-md);
		border-bottom: 1px solid var(--mantine-color-default-border);
		background: var(--mantine-color-body);
	}

	:global([data-design-sheet-heading]) {
		display: flex;
		min-width: 0;
		flex-direction: column;
		gap: calc(var(--mantine-spacing-md) * 0.25);
	}

	:global([data-design-sheet-title]) {
		overflow-wrap: anywhere;
		font-size: var(--mantine-font-size-lg);
		font-weight: var(--mantine-font-weight-medium);
	}

	:global([data-design-sheet-description]) {
		color: var(--mantine-color-dimmed);
		font-size: var(--mantine-font-size-sm);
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
