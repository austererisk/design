<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		legend?: string;
		legendSnippet?: Snippet;
		required?: boolean;
		span?: number | string;
		variant?: 'plain' | 'card';
		gap?: 'xs' | 'sm' | 'md';
		class?: string;
		children: Snippet;
	}

	let {
		legend,
		legendSnippet,
		required = false,
		span,
		variant = 'plain',
		gap = 'sm',
		class: className,
		children
	}: Props = $props();
</script>

<fieldset
	class={[
		'field-group',
		variant === 'card' && 'field-group-card',
		className,
		span !== undefined && `child-span-${span}`
	]}
	data-gap={gap}
>
	{#if legend || legendSnippet}
		<legend class="field-group-legend">
			{#if legendSnippet}
				{@render legendSnippet()}
			{:else}
				{legend}
			{/if}
			{#if required}<span class="field-group-required" aria-hidden="true">*</span>{/if}
		</legend>
	{/if}
	{@render children()}
</fieldset>

<style>
	.field-group {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-sm);
		min-width: 0;
		margin: 0;
		padding: 0;
		border: 0;
	}

	.field-group[data-gap="xs"] {
		gap: var(--spacing-xs);
	}

	.field-group[data-gap="md"] {
		gap: var(--spacing-md);
	}

	.field-group-card {
		padding: var(--spacing-md);
		border: var(--border-default);
		border-radius: var(--border-radius);
	}

	.field-group-legend {
		padding: 0;
		color: var(--color-text-secondary);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-normal);
	}

	.field-group-card > .field-group-legend {
		padding: 0 var(--spacing-sm);
	}

	.field-group-required {
		margin-left: var(--spacing-xs);
	}
</style>
