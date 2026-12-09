<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import type { ComponentProps, Snippet } from 'svelte';

	type RootProps = ComponentProps<typeof DropdownMenu.Root>;

	interface Props extends Omit<RootProps, 'children'> {
		children: Snippet;
	}

	let { children, ...rest }: Props = $props();
</script>

<DropdownMenu.Root {...rest}>
	{@render children()}
</DropdownMenu.Root>
