<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		class?: string;
		children: Snippet;
	}

	let { class: className = '', children }: Props = $props();

	const classes = $derived(['dialog-actions', className].filter(Boolean).join(' '));
</script>

<div class={classes}>
	{@render children()}
</div>

<style>
	:global(.dialog-actions) {
		display: flex;
		justify-content: flex-end;
		gap: calc(var(--mantine-spacing-md) * 0.5);
		margin-top: calc(var(--mantine-spacing-md) * 0.25);
	}
</style>
