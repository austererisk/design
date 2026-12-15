<script lang="ts">
	import { Dialog } from 'bits-ui';
	import type { ComponentProps, Snippet } from 'svelte';

	type ContentProps = ComponentProps<typeof Dialog.Content>;

	interface Props {
		open?: boolean;
		title: string;
		description?: string;
		escapeKeydownBehavior?: ContentProps['escapeKeydownBehavior'];
		interactOutsideBehavior?: ContentProps['interactOutsideBehavior'];
		class?: string;
		children: Snippet;
	}

	let {
		open = $bindable(false),
		title,
		description = '',
		escapeKeydownBehavior = 'close',
		interactOutsideBehavior = 'close',
		class: className = '',
		children
	}: Props = $props();
</script>

<Dialog.Root bind:open>
	<Dialog.Portal>
		<Dialog.Overlay data-design-dialog-overlay="" />
		<Dialog.Content
			data-design-dialog-content=""
			class={className || undefined}
			{escapeKeydownBehavior}
			{interactOutsideBehavior}
		>
			<Dialog.Title data-design-dialog-title="">{title}</Dialog.Title>
			{#if description}
				<Dialog.Description data-design-dialog-description="">{description}</Dialog.Description>
			{/if}
			{@render children()}
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>

<style>
	:global([data-design-dialog-overlay]) {
		position: fixed;
		inset: 0;
		z-index: var(--z-modal);
		background: var(--color-overlay);
	}

	:global([data-design-dialog-content]) {
		position: fixed;
		top: 50%;
		left: 50%;
		z-index: calc(var(--z-modal) + 1);
		display: flex;
		width: min(460px, calc(100vw - var(--space-4) * 2));
		max-height: min(680px, calc(100dvh - var(--space-4) * 2));
		flex-direction: column;
		gap: var(--space-3);
		overflow: auto;
		padding: var(--space-4);
		border: var(--border);
		border-radius: var(--radius);
		background: var(--color-bg);
		color: var(--color-fg);
		transform: translate(-50%, -50%);
	}

	:global([data-design-dialog-title]) {
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-medium);
	}

	:global([data-design-dialog-description]) {
		color: var(--color-muted);
		font-size: var(--font-size-sm);
	}
</style>
