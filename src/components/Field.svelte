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

	[data-field] :global(input) {
		width: 100%;
		min-height: var(--control-height);
		padding: 0 var(--mantine-spacing-sm);
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-default);
		color: var(--mantine-color-text);
		font-size: max(1rem, 1em);
		font-weight: var(--mantine-font-weight-regular);
		outline: none;
	}

	[data-field] :global(textarea),
	[data-field] :global(select) {
		width: 100%;
		padding: calc(var(--mantine-spacing-md) * 0.5) var(--mantine-spacing-sm);
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-default);
		color: var(--mantine-color-text);
		font-size: max(1rem, 1em);
		font-weight: var(--mantine-font-weight-regular);
		outline: none;
	}

	[data-field] :global(textarea) {
		resize: vertical;
	}

	[data-field] :global(select) {
		height: var(--control-height);
		padding: 0 var(--mantine-spacing-sm);
	}

	[data-field] :global(input:focus),
	[data-field] :global(textarea:focus),
	[data-field] :global(select:focus) {
		border-color: var(--mantine-primary-color-filled);
		outline: none;
	}

	[data-field][data-invalid] :global(input),
	[data-field][data-invalid] :global(textarea),
	[data-field][data-invalid] :global(select),
	[data-field] :global(input[aria-invalid='true']),
	[data-field] :global(textarea[aria-invalid='true']),
	[data-field] :global(select[aria-invalid='true']) {
		border-color: var(--mantine-color-red-text);
	}

	[data-field] :global(input:disabled),
	[data-field] :global(textarea:disabled),
	[data-field] :global(select:disabled) {
		background: var(--mantine-color-disabled);
		color: var(--mantine-color-disabled-color);
		cursor: not-allowed;
		opacity: 1;
	}

	[data-field-error] {
		margin: 0;
		color: var(--mantine-color-red-text);
		font-size: var(--mantine-font-size-sm);
		font-weight: var(--mantine-font-weight-regular);
	}
</style>
