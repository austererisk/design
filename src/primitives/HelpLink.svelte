<script lang="ts">
	import { openHelpDoc } from '../lib/store/help.svelte.js';
	import { tooltip } from '../lib/helpers/tooltip.svelte.js';

	type Props = {
		/** Help article id (e.g. `create-team`, `join-team`). Prefer first-class ids over hashes. */
		docId: string;
		/** Optional heading slug within the doc when no dedicated article exists. */
		hash?: string | undefined;
		size?: "compact" | "default" | undefined;
		/** Prefer `icon` (`?` only). `default` = ? + “Help” (legacy; avoid). */
		variant?: "icon" | "default" | undefined;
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
	<span class="help-mark" aria-hidden="true"><span class="help-glyph">?</span></span>
	{#if variant === "default"}
		<span class="help-link-text">{label}</span>
	{/if}
</button>

<style>
	.help-link {
		all: unset;
		box-sizing: border-box;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--gap-button);
		color: color-mix(
			in srgb,
			var(--color-text-secondary) 62%,
			var(--color-bg-secondary)
		);
		flex-shrink: 0;
		cursor: pointer;
		font-family: var(--font-family);
		font-weight: var(--font-weight-medium);
	}

	.help-link:hover {
		color: var(--color-text-secondary);
	}

	.help-mark {
		display: grid;
		place-items: center;
		box-sizing: border-box;
		border-radius: 50%;
		border: var(--border-width-thin) solid currentColor;
		line-height: 0;
		flex-shrink: 0;
	}

	.help-glyph {
		line-height: 1;
		translate: 0 -0.03em;
	}

	.help-link[data-variant="icon"] {
		min-width: var(--height-button);
		min-height: var(--height-button);
	}

	.help-link[data-variant="icon"][data-size="compact"] {
		min-width: auto;
		min-height: auto;
	}

	.help-link[data-size="compact"] {
		font-size: var(--font-size-sm);
	}

	.help-link[data-size="compact"] .help-mark {
		width: 0.8125rem;
		height: 0.8125rem;
	}

	.help-link[data-size="compact"] .help-glyph {
		font-size: 0.5rem;
	}

	.help-link[data-size="default"] {
		font-size: var(--font-size-button);
	}

	.help-link[data-size="default"] .help-mark {
		width: calc(var(--icon-size-button) * 0.85);
		height: calc(var(--icon-size-button) * 0.85);
	}

	.help-link[data-size="default"] .help-glyph {
		font-size: calc(var(--icon-size-button) * 0.5);
	}

	.help-link[data-variant="default"][data-size="default"] {
		/* Match text-button footers: readable control, not icon-only chrome. */
		padding: 0;
	}

	.help-link-text {
		white-space: nowrap;
	}
</style>
