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
		<Dialog.Content
			data-design-dialog-content=""
			class={className ? `p-modal ${className}` : 'p-modal'}
			{escapeKeydownBehavior}
			{interactOutsideBehavior}
			onclick={(event) => {
				if (interactOutsideBehavior === 'close' && event.target === event.currentTarget) {
					open = false;
				}
			}}
		>
			<div class="p-modal__dialog">
				<header class="p-modal__header">
					<Dialog.Title class="p-modal__title" data-design-dialog-title="">{title}</Dialog.Title>
					<Dialog.Close class="p-modal__close" aria-label="Close dialog">Close</Dialog.Close>
				</header>
				{#if description}
					<Dialog.Description data-design-dialog-description="">{description}</Dialog.Description>
				{/if}
				{@render children()}
			</div>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
