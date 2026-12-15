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
		<p id={errorId} data-field-error class="field-error" role="alert">{error}</p>
	{/if}
</div>

<style>
	[data-field] {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		font-size: var(--font-size-sm);
	}

	[data-field-label] {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		font-weight: var(--font-weight-medium);
	}
</style>
