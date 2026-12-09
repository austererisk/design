<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		busy?: boolean;
		class?: string;
		children: Snippet;
	}

	let { busy = false, class: className = '', children }: Props = $props();

	const classes = $derived(['dialog-actions', className].filter(Boolean).join(' '));
</script>

<div class={classes} aria-busy={busy || undefined}>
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
