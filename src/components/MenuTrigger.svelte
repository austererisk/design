<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { ComponentProps, Snippet } from 'svelte';

	type TriggerProps = ComponentProps<typeof DropdownMenu.Trigger>;

	interface Props extends Omit<TriggerProps, 'children' | 'child' | 'class'> {
		child?: TriggerProps['child'];
		children?: Snippet;
		class?: string;
	}

	let { child, children, class: className = '', ...rest }: Props = $props();
</script>

<DropdownMenu.Trigger
	{...rest}
	{child}
	class={className ? `p-contextual-menu__toggle ${className}` : 'p-contextual-menu__toggle'}
>
	{@render children?.()}
</DropdownMenu.Trigger>
