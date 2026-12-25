<script lang="ts">
	import type { Snippet } from "svelte";
	import type { SeverityTypes } from '../lib/types/ui.js';

	import type { UnpluginIcon } from '../lib/types/ui.js';

	// Icons
	import InfoIcon from "@tabler/icons-svelte-runes/icons/info-circle";
	import CheckIcon from "@tabler/icons-svelte-runes/icons/check";
	import ErrorIcon from "@tabler/icons-svelte-runes/icons/exclamation-circle";
	import WarningIcon from "@tabler/icons-svelte-runes/icons/info-triangle";
	import LoadingIcon from "@tabler/icons-svelte-runes/icons/loader-2";

	const ICON_MAP: Record<SeverityTypes, UnpluginIcon> = {
		default: InfoIcon,
		info: InfoIcon,
		success: CheckIcon,
		error: ErrorIcon,
		warning: WarningIcon,
	} as const;

	type MessageBlockProps = {
		/**
		 * Optional heading above the message. No title unless this is passed
		 * (severity does not invent “Info” / “Warning” labels).
		 */
		title?: string | undefined;
		message: string;
		severity?: SeverityTypes | undefined;
		loading?: boolean | undefined;
		action?: Snippet | undefined;
		/** Structured content rendered below the message row. */
		body?: Snippet | undefined;
		/**
		 * Stretch to 100% of the parent width. Omit for content-sized width
		 * (grows with copy, wraps only at the parent edge). To wrap earlier,
		 * constrain the parent — do not add a MessageBlock max-width.
		 */
		fullWidth?: boolean | undefined;
		size?: "default" | "compact" | undefined;
		/** Announce errors immediately or status updates politely. */
		role?: "alert" | "status" | undefined;
	};

	const {
		title,
		message,
		severity = "default",
		loading = false,
		action,
		body,
		fullWidth = false,
		size = "default",
		role = undefined,
	}: MessageBlockProps = $props();

	const Icon = $derived(loading ? LoadingIcon : ICON_MAP[severity]);
	const hasAction = $derived(Boolean(action));
	const showTitle = $derived(size === "default" && Boolean(title?.trim()));
</script>

<div
	class="message-block-wrapper"
	data-size={size}
	data-full-width={fullWidth}
	{role}
	aria-live={role === "status" ? "polite" : role === "alert" ? "assertive" : undefined}
>
	<div
		class={["message-block", "h-stack-sm"]}
		data-severity={severity}
		data-loading={loading}
		data-full-width={fullWidth}
		data-has-action={hasAction}
	>
		<div class="icon-column" data-loading={loading}>
			<Icon />
		</div>
		<div class={["content-column", showTitle && "v-stack-sm"]}>
			{#if showTitle}
				<div class="h-stack">
					<span class="message-title">{title?.trim()}</span>
				</div>
			{/if}
			<div class="message-row" data-has-action={hasAction}>
				<span class="message-text">{message}</span>
				{#if action}
					<div class="action-row">
						{@render action()}
					</div>
				{/if}
			</div>
			{#if body}
				<div class="message-body">
					{@render body()}
				</div>
			{/if}
		</div>
	</div>
</div>

<style>
	.message-title {
		font-weight: var(--font-weight-semibold);
	}

	/*
	 * Default: content-sized (`max-content`), capped at the parent lane
	 * (`max-width: 100%`). Wrap only when the parent is actually too narrow.
	 * fullWidth: stretch to 100% of the parent. Early wrap = constrain the
	 * parent, not this component.
	 */
	.message-block-wrapper {
		display: flex;
		align-items: stretch;
		justify-content: flex-start;
		box-sizing: border-box;
		width: max-content;
		max-width: 100%;
		/* Center / row flex parents must not flex-shrink us below the sentence. */
		flex-shrink: 0;
		/* Column flex parents (stretch) must not widen us to the full lane. */
		align-self: center;
		height: auto;
	}

	.message-block-wrapper[data-full-width="true"] {
		width: 100%;
		align-self: stretch;
		flex-shrink: 1;
	}

	.message-block {
		border-radius: var(--border-radius);
		box-sizing: border-box;
		width: max-content;
		max-width: 100%;
		padding: var(--spacing-sm) var(--spacing-md);
		/* Body size so icon `1lh` matches the message span (`span, p` is `--font-size-md`). */
		font-size: var(--font-size-md);
		/* First-line icon alignment (single-line ≈ centered; multi-line stays top). */
		align-items: flex-start;
	}

	.message-block[data-full-width="true"] {
		width: 100%;
	}

	.message-block-wrapper[data-size="compact"] .message-block {
		padding: var(--spacing-sm);
	}

	.icon-column {
		flex-shrink: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		/* Same metrics as `.message-text` so `1lh` pins to the first line. */
		line-height: var(--line-height-prose);
		height: 1lh;
	}

	.icon-column :global(svg) {
		display: block;
		width: 1.125em;
		height: 1.125em;
	}

	.icon-column[data-loading="true"] :global(svg) {
		animation: message-block-spin var(--animation-duration-spin) linear infinite;
	}

	@keyframes message-block-spin {
		to {
			transform: rotate(360deg);
		}
	}

	.content-column {
		flex: 0 1 auto;
		min-width: 0;
	}

	.message-block[data-full-width="true"] .content-column {
		flex: 1 1 auto;
	}

	.message-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--spacing-sm) var(--spacing-md);
		min-width: 0;
	}

	.message-text {
		flex: 0 1 auto;
		/* Wrap only when the block is capped by max-width: 100% / fullWidth. */
		overflow-wrap: break-word;
		text-align: left;
		line-height: var(--line-height-prose);
	}

	.message-row[data-has-action="true"] .message-text {
		flex: 1 1 12rem;
		min-width: 0;
	}

	.message-body {
		margin-top: var(--spacing-sm);
		min-width: 0;
	}

	.action-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: flex-end;
		gap: var(--spacing-sm);
		flex: 0 0 auto;
		margin-inline-start: auto;
		min-width: 0;
	}

	.action-row :global(.button),
	.action-row :global(a),
	.action-row :global(button) {
		flex: 0 0 auto;
	}

	/*
	 * Narrow viewport: stack action under the message so copy gets the full
	 * width instead of a squeezed side column. Content-sized blocks cap at the
	 * parent width, so flex wrapping handles narrower parents such as drawers.
	 */
	@media screen and (max-width: 768px) {
		.message-row[data-has-action="true"] {
			flex-direction: column;
			align-items: stretch;
		}

		.message-row[data-has-action="true"] .message-text {
			flex: 1 1 auto;
		}

		.message-row[data-has-action="true"] .action-row {
			width: 100%;
			margin-inline-start: 0;
			justify-content: stretch;
		}

		.message-row[data-has-action="true"] .action-row :global(button),
		.message-row[data-has-action="true"] .action-row :global(a) {
			min-height: var(--height-button);
			width: 100%;
			justify-content: center;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.icon-column[data-loading="true"] :global(svg) {
			animation: none;
		}
	}

	/* Filled severity: styles/src/severity.css */
</style>
