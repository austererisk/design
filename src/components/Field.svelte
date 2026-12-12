<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label: string;
		error?: string | null;
		errorId?: string;
		class?: string;
		children: Snippet;
	}

	let { label, error = null, errorId, class: className = '', children }: Props = $props();
</script>

<div
	data-field
	data-invalid={error ? '' : undefined}
	class={className || undefined}
>
	<label data-field-label>
		<span>{label}</span>
		{@render children()}
	</label>
	{#if error}
		<p id={errorId} data-field-error role="alert">{error}</p>
	{/if}
</div>

<style>
	[data-field] {
		display: flex;
		flex-direction: column;
		gap: calc(var(--mantine-spacing-md) * 0.5);
		font-size: var(--mantine-font-size-sm);
	}

	[data-field-label] {
		display: flex;
		flex-direction: column;
		gap: calc(var(--mantine-spacing-md) * 0.5);
		font-weight: var(--mantine-font-weight-medium);
	}

	[data-field-error] {
		margin: 0;
		color: var(--mantine-color-red-text);
		font-size: var(--mantine-font-size-sm);
		font-weight: var(--mantine-font-weight-regular);
	}
</style>
