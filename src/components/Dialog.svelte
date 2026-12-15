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
		z-index: var(--mantine-z-index-modal);
		background: rgb(0 0 0 / 60%);
	}

	:global([data-design-dialog-content]) {
		position: fixed;
		top: 50%;
		left: 50%;
		z-index: calc(var(--mantine-z-index-modal) + 1);
		display: flex;
		width: min(460px, calc(100vw - var(--mantine-spacing-md) * 2));
		max-height: min(680px, calc(100dvh - var(--mantine-spacing-md) * 2));
		flex-direction: column;
		gap: var(--mantine-spacing-md);
		overflow: auto;
		padding: var(--mantine-spacing-md);
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-body);
		box-shadow: var(--mantine-shadow-md);
		transform: translate(-50%, -50%);
	}

	:global([data-design-dialog-content]:focus-visible) {
		outline: var(--focus-ring-width) solid var(--mantine-primary-color-filled);
		outline-offset: var(--focus-ring-offset);
	}

	:global([data-design-dialog-title]) {
		font-size: var(--mantine-font-size-lg);
		font-weight: var(--mantine-font-weight-medium);
	}

	:global([data-design-dialog-description]) {
		color: var(--mantine-color-dimmed);
		font-size: var(--mantine-font-size-sm);
	}
</style>
