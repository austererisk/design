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
		align-items: center;
		gap: calc(var(--mantine-spacing-md) * 0.5);
		padding: calc(var(--mantine-spacing-xs) / 1.5) var(--mantine-spacing-sm);
		border-radius: var(--mantine-radius-default);
		color: var(--mantine-color-text);
		font-size: var(--mantine-font-size-sm);
		text-align: left;
		user-select: none;
		cursor: pointer;
	}

	:global([data-design-menu-item][data-highlighted]) {
		background: light-dark(var(--mantine-color-gray-1), var(--mantine-color-dark-4));
		color: var(--mantine-color-text);
	}

	:global([data-design-menu-item]:focus-visible) {
		outline: var(--focus-ring-width) solid var(--mantine-primary-color-filled);
		outline-offset: var(--focus-ring-offset);
	}

	:global([data-design-menu-item][data-highlighted]:active) {
		background: light-dark(var(--mantine-color-gray-2), var(--mantine-color-dark-5));
	}

	:global([data-design-menu-item][data-disabled]) {
		cursor: not-allowed;
		opacity: var(--opacity-disabled);
	}

	:global([data-design-menu-item][data-active]) {
		border-radius: var(--mantine-radius-sm);
		background: light-dark(
			var(--mantine-color-blue-0),
			color-mix(in srgb, var(--mantine-color-blue-6), transparent 83%)
		);
		color: light-dark(var(--mantine-color-blue-8), var(--mantine-color-blue-2));
	}

	:global([data-design-menu-item][data-destructive]) {
		color: var(--mantine-color-red-text);
	}

	:global([data-design-menu-item][data-destructive][data-highlighted]) {
		background: var(--mantine-color-red-light);
		color: var(--mantine-color-red-text);
	}

	:global([data-design-menu-item] [data-menu-item-icon]) {
		flex: 0 0 auto;
		width: 1em;
		height: 1em;
	}
</style>
