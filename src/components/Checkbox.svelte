<script lang="ts">
	import { Checkbox as CheckboxPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';

	type RootProps = ComponentProps<typeof CheckboxPrimitive.Root>;

	interface Props extends Omit<RootProps, 'class' | 'children'> {
		label?: string;
		class?: string;
	}

	const uid = $props.id();

	let {
		label = '',
		class: className = '',
		checked = $bindable(false),
		id = uid,
		...rest
	}: Props = $props();
</script>

{#snippet control()}
	<CheckboxPrimitive.Root
		bind:checked
		{id}
		{...rest}
		class={className || undefined}
		data-checkbox-root=""
	/>
{/snippet}

{#if label}
	<div data-checkbox-field>
		{@render control()}
		<label data-checkbox-label for={id}>{label}</label>
	</div>
{:else}
	{@render control()}
{/if}

<style>
	:global([data-checkbox-root]) {
		display: inline-grid;
		place-items: center;
		width: 20px;
		height: 20px;
		min-width: 20px;
		padding: 0;
		border: var(--border);
		border-radius: var(--radius);
		background: var(--color-bg);
		color: var(--color-bg);
		cursor: pointer;
		transition: var(--transition);
	}

	:global([data-checkbox-root]:hover:not(:disabled):not([data-disabled])) {
		background: var(--color-hover);
	}

	:global([data-checkbox-root][data-state='checked']),
	:global([data-checkbox-root][data-state='indeterminate']) {
		background: var(--color-fg);
		color: var(--color-bg);
	}

	:global([data-checkbox-root][data-state='checked']:hover:not(:disabled):not([data-disabled])),
	:global(
			[data-checkbox-root][data-state='indeterminate']:hover:not(:disabled):not([data-disabled])
		) {
		background: var(--color-fg);
		opacity: 0.85;
	}

	:global([data-checkbox-root][data-state='checked']::after) {
		content: '';
		width: 4px;
		height: 9px;
		border: solid currentColor;
		border-width: 0 2px 2px 0;
		transform: translateY(-1px) rotate(45deg);
	}

	:global([data-checkbox-root][data-state='indeterminate']::after) {
		content: '';
		width: 10px;
		height: 2px;
		background: currentColor;
	}

	[data-checkbox-field] {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}

	[data-checkbox-label] {
		cursor: pointer;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-regular);
	}

	@media (max-width: 47.99em) {
		[data-checkbox-label] {
			display: flex;
			min-height: var(--control-height);
			align-items: center;
		}
	}
</style>
