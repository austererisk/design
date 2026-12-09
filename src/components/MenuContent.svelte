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

	const classes = $derived(['menu-content', className].filter(Boolean).join(' '));
</script>

<DropdownMenu.Portal>
	<DropdownMenu.Content class={classes} {align} {sideOffset}>
		{@render children()}
	</DropdownMenu.Content>
</DropdownMenu.Portal>

<style>
	:global(.menu-content) {
		z-index: var(--mantine-z-index-popover);
		display: flex;
		min-width: 200px;
		flex-direction: column;
		padding: calc(var(--mantine-spacing-md) * 0.25);
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-body);
		color: var(--mantine-color-text);
		box-shadow: var(--mantine-shadow-md);
	}

	@media (max-width: 47.99em) {
		:global(.menu-item) {
			min-height: var(--touch-target-min);
		}
	}
</style>
