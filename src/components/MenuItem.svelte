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
	class={className ? `p-contextual-menu__link ${className}` : 'p-contextual-menu__link'}
	{onSelect}
	{disabled}
	data-active={active ? '' : undefined}
	data-destructive={destructive ? '' : undefined}
>
	{@render children()}
</DropdownMenu.Item>
