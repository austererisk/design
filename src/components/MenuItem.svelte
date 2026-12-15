<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { ComponentProps, Snippet } from 'svelte';

	type ItemProps = ComponentProps<typeof DropdownMenu.Item>;

	interface Props {
		onSelect?: ItemProps['onSelect'];
		disabled?: boolean;
		active?: boolean;
		destructive?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		onSelect,
		disabled = false,
		active = false,
		destructive = false,
		class: className = '',
		children
	}: Props = $props();
</script>

<DropdownMenu.Item
	data-design-menu-item=""
	class={className || undefined}
	{onSelect}
	{disabled}
	data-active={active ? '' : undefined}
	data-destructive={destructive ? '' : undefined}
>
	{@render children()}
</DropdownMenu.Item>

<style>
	:global([data-design-menu-item]) {
		display: flex;
		min-height: var(--control-height);
		align-items: center;
		gap: var(--space-2);
		padding: 0 var(--space-2);
		border-radius: var(--radius);
		color: var(--color-fg);
		font-size: var(--font-size-sm);
		text-align: left;
		user-select: none;
		cursor: pointer;
		transition: var(--transition);
	}

	:global([data-design-menu-item][data-highlighted]) {
		background: var(--color-hover);
		color: var(--color-fg);
	}

	:global([data-design-menu-item][data-highlighted]:active) {
		background: var(--color-active);
	}

	:global([data-design-menu-item][data-active]) {
		background: var(--color-active);
		font-weight: var(--font-weight-medium);
	}

	:global([data-design-menu-item][data-destructive]) {
		color: var(--color-fg);
		font-weight: var(--font-weight-medium);
	}

	:global([data-design-menu-item] [data-menu-item-icon]) {
		flex: 0 0 auto;
		width: var(--icon-size);
		height: var(--icon-size);
	}
</style>
