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

	const classes = $derived(['field', className].filter(Boolean).join(' '));
</script>

<div class={classes}>
	<label class="field-label">
		<span>{label}</span>
		{@render children()}
	</label>
	{#if error}
		<p id={errorId} class="field-error">{error}</p>
	{/if}
</div>

<style>
	.field {
		display: flex;
		flex-direction: column;
		gap: calc(var(--mantine-spacing-md) * 0.5);
		font-size: var(--mantine-font-size-sm);
	}

	.field-label {
		display: flex;
		flex-direction: column;
		gap: calc(var(--mantine-spacing-md) * 0.5);
		font-weight: var(--mantine-font-weight-medium);
	}

	.field :global(input) {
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

	.field :global(textarea),
	.field :global(select) {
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

	.field :global(textarea) {
		resize: vertical;
	}

	.field :global(select) {
		height: var(--control-height);
		padding: 0 var(--mantine-spacing-sm);
	}

	.field :global(input:focus),
	.field :global(textarea:focus),
	.field :global(select:focus) {
		border-color: var(--mantine-primary-color-filled);
		outline: none;
	}

	.field :global(input[aria-invalid='true']),
	.field :global(textarea[aria-invalid='true']),
	.field :global(select[aria-invalid='true']) {
		border-color: var(--mantine-color-red-text);
	}

	.field :global(input:disabled),
	.field :global(textarea:disabled),
	.field :global(select:disabled) {
		background: var(--mantine-color-disabled);
		color: var(--mantine-color-disabled-color);
		cursor: not-allowed;
		opacity: 1;
	}
</style>
