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
		padding: 0 var(--mantine-spacing-sm);
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-default);
		color: var(--mantine-color-text);
		font-family: inherit;
		font-size: max(1rem, 1em);
		font-weight: var(--mantine-font-weight-regular);
		outline: none;
	}

	:global([data-input-root]:focus) {
		border-color: var(--mantine-primary-color-filled);
	}

	:global([data-input-root][aria-invalid='true']) {
		border-color: var(--mantine-color-red-text);
	}

	:global([data-input-root]:disabled) {
		background: var(--mantine-color-disabled);
		color: var(--mantine-color-disabled-color);
		cursor: not-allowed;
		opacity: 1;
	}
</style>
