<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { ComponentProps, Snippet } from 'svelte';

	type ContentProps = ComponentProps<typeof DropdownMenu.Content>;

	interface Props {
		align?: ContentProps['align'];
		sideOffset?: ContentProps['sideOffset'];
		class?: string;
		children: Snippet;
	}

	let { align = 'start', sideOffset = 6, class: className = '', children }: Props = $props();
</script>

<DropdownMenu.Portal>
	<DropdownMenu.Content
		data-design-menu-content=""
		class={className || undefined}
		{align}
		{sideOffset}
	>
		{@render children()}
	</DropdownMenu.Content>
</DropdownMenu.Portal>

<style>
	:global([data-design-menu-content]) {
		z-index: var(--z-popover);
		display: flex;
		min-width: 200px;
		flex-direction: column;
		padding: var(--space-1);
		border: var(--border);
		border-radius: var(--radius);
		background: var(--color-bg);
		color: var(--color-fg);
	}
</style>
