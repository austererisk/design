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
		class={className ? `p-contextual-menu__dropdown ${className}` : 'p-contextual-menu__dropdown'}
		aria-hidden="false"
		{align}
		{sideOffset}
	>
		{@render children()}
	</DropdownMenu.Content>
</DropdownMenu.Portal>
