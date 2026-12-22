<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { AlertVariant } from '../lib/types/ui.js';

	interface Props {
		children: Snippet;
		actions?: Snippet;
		role?: 'alert' | 'status';
		placement?: 'top-end' | 'bottom-end';
		severity?: AlertVariant;
	}

	let {
		children,
		actions,
		role = 'alert',
		placement = 'top-end',
		severity = 'default',
	}: Props = $props();
</script>

<div class="toast" data-placement={placement} data-severity={severity} {role}>
	<div class="toast-message">{@render children()}</div>
	{#if actions}
		<div class="toast-actions">{@render actions()}</div>
	{/if}
</div>

<style>
	.toast {
		position: fixed;
		right: var(--spacing-md);
		z-index: var(--z-index-feedback);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--spacing-sm);
		max-width: min(32rem, calc(100vw - var(--spacing-lg)));
		padding: var(--spacing-sm) var(--spacing-md);
		border: var(--border-default);
		border-radius: var(--border-radius);
		background: var(--color-bg-modal);
		color: var(--color-text-primary);
		font-size: var(--font-size-sm);
		pointer-events: auto;
	}

	.toast[data-placement="top-end"] {
		top: calc(var(--height-header) + var(--spacing-sm));
	}

	.toast[data-placement="bottom-end"] {
		bottom: var(--spacing-md);
	}

	.toast-message {
		min-width: 0;
		flex: 1 1 12rem;
	}

	.toast-actions {
		display: flex;
		gap: var(--spacing-xs);
		flex: 0 0 auto;
	}

	@media screen and (max-width: 1024px) {
		.toast[data-placement="bottom-end"] {
			bottom: calc(var(--height-footer) + env(safe-area-inset-bottom, 0px) + var(--spacing-md));
		}
	}
</style>
