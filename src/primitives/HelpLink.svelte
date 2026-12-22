<script lang="ts">
	import HelpCircleIcon from "@tabler/icons-svelte-runes/icons/help-circle";
	import { openHelpDoc } from '../lib/store/help.svelte.js';
	import { tooltip } from '../lib/helpers/tooltip.svelte.js';

	type Props = {
		/** Help article id (e.g. `create-team`, `join-team`). Prefer first-class ids over hashes. */
		docId: string;
		/** Optional heading slug within the doc when no dedicated article exists. */
		hash?: string | undefined;
		size?: "compact" | "default" | undefined;
		variant?: "icon" | undefined;
		label?: string | undefined;
	};

	const {
		docId,
		hash,
		size = "default",
		variant = "icon",
		label = "Help",
	}: Props = $props();

	function handleClick(e: MouseEvent) {
		e.preventDefault();
		e.stopPropagation();
		openHelpDoc({ docId, hash });
	}
</script>

<button
	type="button"
	class="help-link"
	data-size={size}
	data-variant={variant}
	aria-label={label}
	{@attach tooltip(label)}
	onclick={handleClick}
>
	<HelpCircleIcon aria-hidden="true" />
</button>

<style>
	.help-link {
		all: unset;
		box-sizing: border-box;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--gap-button);
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		color: var(--color-text-secondary);
		flex-shrink: 0;
		cursor: pointer;
		font-family: var(--font-family);
		font-weight: var(--font-weight-medium);
		&:focus-visible {
			border-color: var(--color-focus);
		}
	}

	.help-link:hover {
		opacity: var(--opacity-hover);
	}

	.help-link[data-variant="icon"] {
		min-width: var(--height-button);
		min-height: var(--height-button);
	}

	.help-link[data-variant="icon"][data-size="compact"] {
		min-width: auto;
		min-height: auto;
	}

	.help-link[data-size="compact"] :global(svg) {
		width: calc(var(--icon-size-default) * 0.72);
		height: calc(var(--icon-size-default) * 0.72);
	}

	.help-link[data-size="default"] :global(svg) {
		width: calc(var(--icon-size-button) * 0.85);
		height: calc(var(--icon-size-button) * 0.85);
	}
</style>
