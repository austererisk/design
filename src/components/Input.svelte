<script lang="ts">
	import { Input as InputPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';

	type RootProps = ComponentProps<typeof InputPrimitive.Root>;

	interface Props extends Omit<RootProps, 'class' | 'value'> {
		value?: string;
		class?: string;
	}

	let {
		value = $bindable(''),
		ref = $bindable<HTMLInputElement | null>(null),
		class: className = '',
		...rest
	}: Props = $props();
</script>

<InputPrimitive.Root
	bind:value
	bind:ref
	{...rest}
	class={className || undefined}
	data-input-root=""
/>

<style>
	:global([data-input-root]) {
		width: 100%;
		min-height: var(--control-height);
		padding: 0 var(--space-2);
		border: var(--border);
		border-radius: var(--radius);
		background: var(--color-bg);
		color: var(--color-fg);
		font-family: inherit;
		font-size: max(var(--font-size-md), 1em);
		font-weight: var(--font-weight-regular);
		transition: var(--transition);
	}
</style>
