<script lang="ts">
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
	<span class="help-mark" aria-hidden="true"><span class="help-glyph">?</span></span>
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
		&:focus-visible {
			outline: 2px solid var(--color-focus);
			outline-offset: 2px;
		}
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
		width: calc(var(--icon-size-default) * 0.72);
		height: calc(var(--icon-size-default) * 0.72);
	}

	.help-link[data-size="compact"] .help-glyph {
		font-size: calc(var(--icon-size-default) * 0.44);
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
</style>
