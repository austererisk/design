<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		placement?: 'top-end' | 'bottom-end';
		label?: string;
		role?: 'alert' | 'status' | 'region';
	}

	let { children, placement = 'top-end', label, role = 'region' }: Props = $props();
</script>

<div class="overlay-panel" data-placement={placement} role={role === 'region' ? undefined : role} aria-label={label}>
	{@render children()}
</div>

<style>
	.overlay-panel {
		position: fixed;
		right: var(--spacing-md);
		z-index: var(--z-index-feedback);
		width: min(32rem, calc(100vw - var(--spacing-lg)));
		max-height: calc(100dvh - var(--height-header) - var(--spacing-lg));
		overflow: auto;
		border-radius: var(--border-radius);
		pointer-events: auto;
	}

	.overlay-panel[data-placement="top-end"] {
		top: calc(var(--height-header) + var(--spacing-md));
	}

	.overlay-panel[data-placement="bottom-end"] {
		bottom: var(--spacing-md);
	}

	@media (max-width: 1024px) {
		.overlay-panel[data-placement="bottom-end"] {
			bottom: calc(var(--height-footer) + env(safe-area-inset-bottom, 0px) + var(--spacing-md));
			max-height: calc(
				100dvh - var(--height-header) - var(--height-footer) -
					env(safe-area-inset-bottom, 0px) - var(--spacing-lg)
			);
		}
	}
</style>
