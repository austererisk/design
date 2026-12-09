<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		busy?: boolean;
		class?: string;
		children: Snippet;
	}

	let { busy = false, class: className = '', children }: Props = $props();
</script>

<div
	data-dialog-actions
	class={className || undefined}
	aria-busy={busy || undefined}
>
	{@render children()}
</div>

<style>
	[data-dialog-actions] {
		display: flex;
		justify-content: flex-end;
		gap: calc(var(--mantine-spacing-md) * 0.5);
		margin-top: calc(var(--mantine-spacing-md) * 0.25);
	}
</style>
