<script lang="ts">
	import { PinInput as PinInputPrimitive, REGEXP_ONLY_DIGITS } from 'bits-ui';
	import type { ComponentProps } from 'svelte';

	type RootProps = ComponentProps<typeof PinInputPrimitive.Root>;

	interface Props
		extends Omit<
			RootProps,
			'children' | 'class' | 'value' | 'maxlength' | 'pattern' | 'disabled'
		> {
		value?: string;
		class?: string;
		invalid?: boolean;
		maxlength?: number;
		pattern?: string;
		disabled?: boolean;
	}

	let {
		value = $bindable(''),
		ref = $bindable<HTMLDivElement | null>(null),
		inputRef = $bindable<HTMLInputElement | null>(null),
		id,
		inputId = id,
		maxlength = 6,
		pattern = REGEXP_ONLY_DIGITS,
		disabled = false,
		invalid = false,
		class: className = '',
		...rest
	}: Props = $props();
</script>

<div
	data-pin-input-field
	data-invalid={invalid ? '' : undefined}
	data-disabled={disabled ? '' : undefined}
	class={className || undefined}
>
	<PinInputPrimitive.Root
		bind:value
		bind:ref
		bind:inputRef
		{inputId}
		{maxlength}
		{pattern}
		{disabled}
		aria-invalid={invalid ? 'true' : undefined}
		{...rest}
	>
		{#snippet children({ cells })}
			<div data-pin-input-cells>
				{#each cells as cell}
					<PinInputPrimitive.Cell {cell}>
						{cell.char ?? ''}
						{#if cell.hasFakeCaret}
							<span data-pin-input-caret aria-hidden="true"></span>
						{/if}
					</PinInputPrimitive.Cell>
				{/each}
			</div>
		{/snippet}
	</PinInputPrimitive.Root>
</div>

<style>
	[data-pin-input-field] {
		width: 100%;
	}

	:global([data-pin-input-field] [data-pin-input-root]) {
		width: 100%;
	}

	:global([data-pin-input-cells]) {
		display: flex;
		gap: var(--mantine-spacing-xs);
	}

	:global([data-pin-input-field] [data-pin-input-cell]) {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		width: var(--control-height);
		height: var(--control-height);
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-default);
		color: var(--mantine-color-text);
		font-family: inherit;
		font-size: var(--mantine-font-size-lg);
		font-weight: var(--mantine-font-weight-medium);
		line-height: 1;
	}

	:global([data-pin-input-field] [data-pin-input-cell][data-active]) {
		border-color: var(--mantine-primary-color-filled);
	}

	:global([data-pin-input-field][data-invalid] [data-pin-input-cell]) {
		border-color: var(--mantine-color-red-text);
	}

	:global([data-pin-input-field][data-disabled] [data-pin-input-cell]) {
		background: var(--mantine-color-disabled);
		color: var(--mantine-color-disabled-color);
		cursor: not-allowed;
		opacity: 1;
	}

	:global([data-pin-input-caret]) {
		position: absolute;
		width: 2px;
		height: 1.4em;
		background: var(--mantine-primary-color-filled);
		animation: pin-input-caret 1s step-end infinite;
	}

	@keyframes pin-input-caret {
		50% {
			opacity: 0;
		}
	}
</style>
