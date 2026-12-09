<script lang="ts">
	import { Dialog } from 'bits-ui';
	import type { ComponentProps, Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	type CloseProps = ComponentProps<typeof Dialog.Close>;

	/** Button props with a plain class string so callers can spread into Button. */
	type CloseButtonProps = Omit<HTMLButtonAttributes, 'class'> & { class?: string };

	interface Props extends Omit<CloseProps, 'child' | 'children'> {
		children: Snippet<[{ props: CloseButtonProps }]>;
	}

	let { children, ...rest }: Props = $props();
</script>

<Dialog.Close {...rest}>
	{#snippet child({ props })}
		{@render children({ props: props as CloseButtonProps })}
	{/snippet}
</Dialog.Close>
