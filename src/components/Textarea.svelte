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
		padding: calc(var(--mantine-spacing-md) * 0.5) var(--mantine-spacing-sm);
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-default);
		color: var(--mantine-color-text);
		font-family: inherit;
		font-size: max(1rem, 1em);
		font-weight: var(--mantine-font-weight-regular);
		outline: none;
		resize: vertical;
	}

	:global([data-textarea-root]:focus) {
		border-color: var(--mantine-primary-color-filled);
	}

	:global([data-textarea-root][aria-invalid='true']) {
		border-color: var(--mantine-color-red-text);
	}

	:global([data-textarea-root]:disabled) {
		background: var(--mantine-color-disabled);
		color: var(--mantine-color-disabled-color);
		cursor: not-allowed;
		opacity: 1;
	}
</style>
