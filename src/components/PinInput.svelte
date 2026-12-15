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
		gap: var(--space-1);
	}

	:global([data-pin-input-field] [data-pin-input-cell]) {
		position: relative;
		display: flex;
		width: var(--control-height);
		height: var(--control-height);
		align-items: center;
		justify-content: center;
		border: var(--border);
		border-radius: var(--radius);
		background: var(--color-bg);
		color: var(--color-fg);
		font-family: inherit;
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-medium);
		line-height: 1;
		transition: var(--transition);
	}

	:global([data-pin-input-field] [data-pin-input-cell][data-active]) {
		outline: var(--focus-ring);
		outline-offset: calc(var(--focus-ring-offset) * -1);
	}

	:global([data-pin-input-caret]) {
		position: absolute;
		width: 2px;
		height: 1.4em;
		background: var(--color-fg);
		animation: pin-input-caret 1s step-end infinite;
	}

	@keyframes pin-input-caret {
		50% {
			opacity: 0;
		}
	}
</style>
