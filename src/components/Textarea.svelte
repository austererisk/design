<script lang="ts">
	import { Textarea as TextareaPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';

	type RootProps = ComponentProps<typeof TextareaPrimitive.Root>;

	interface Props extends Omit<RootProps, 'class' | 'value'> {
		value?: string;
		class?: string;
	}

	let {
		value = $bindable(''),
		ref = $bindable<HTMLTextAreaElement | null>(null),
		class: className = '',
		...rest
	}: Props = $props();
</script>

<TextareaPrimitive.Root
	bind:value
	bind:ref
	{...rest}
	class={className || undefined}
	data-textarea-root=""
/>

<style>
	:global([data-textarea-root]) {
		width: 100%;
		min-height: calc(var(--control-height) * 1.5);
		padding: var(--space-1) var(--space-2);
		border: var(--border);
		border-radius: var(--radius);
		background: var(--color-bg);
		color: var(--color-fg);
		font-family: inherit;
		font-size: max(var(--font-size-md), 1em);
		font-weight: var(--font-weight-regular);
		resize: vertical;
		transition: var(--transition);
	}
</style>
