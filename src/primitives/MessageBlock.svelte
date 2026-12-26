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
	import ChevronRightIcon from "@tabler/icons-svelte-runes/icons/chevron-right";
	import CopyIcon from "@tabler/icons-svelte-runes/icons/copy";
	import CopyCheckIcon from "@tabler/icons-svelte-runes/icons/copy-check";
	import Button from "./buttons/Button.svelte";
	import { setMessageBlockButtonStyle } from "../lib/helpers/messageBlockContext.js";

	const ICON_MAP: Record<SeverityTypes, UnpluginIcon> = {
		default: InfoIcon,
		info: InfoIcon,
		success: CheckIcon,
		error: ErrorIcon,
		warning: WarningIcon,
	} as const;

	const COPY_FEEDBACK_MS = 2000;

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
		/** Optional diagnostic value shown in a collapsed disclosure beside the actions. */
		details?: string | undefined;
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
		details,
		fullWidth = false,
		size = "default",
		role = undefined,
	}: MessageBlockProps = $props();

	setMessageBlockButtonStyle({
		get severity() {
			return severity;
		},
	});

	const Icon = $derived(loading ? LoadingIcon : ICON_MAP[severity]);
	const hasAction = $derived(Boolean(action));
	const hasDetails = $derived(details !== undefined);
	const showTitle = $derived(size === "default" && Boolean(title?.trim()));

	let copied = $state(false);
	let copyError = $state("");
	let copyTimer: ReturnType<typeof setTimeout> | null = null;
	let copyGeneration = 0;

	$effect(() => {
		void details;
		copyGeneration += 1;
		copied = false;
		copyError = "";
		if (copyTimer !== null) {
			clearTimeout(copyTimer);
			copyTimer = null;
		}
		return () => {
			copyGeneration += 1;
			if (copyTimer !== null) {
				clearTimeout(copyTimer);
				copyTimer = null;
			}
		};
	});

	async function copyDetails(): Promise<void> {
		if (details === undefined) return;
		const generation = ++copyGeneration;
		copyError = "";
		copied = false;
		if (copyTimer !== null) {
			clearTimeout(copyTimer);
			copyTimer = null;
		}
		try {
			await navigator.clipboard.writeText(details);
			if (generation !== copyGeneration) return;
			copied = true;
			copyTimer = setTimeout(() => {
				copied = false;
				copyTimer = null;
			}, COPY_FEEDBACK_MS);
		} catch {
			if (generation !== copyGeneration) return;
			copyError = "Could not copy. Select the text and copy it manually.";
		}
	}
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
			{#if message}
				<div class="message-row">
					<span class="message-text">{message}</span>
				</div>
			{/if}
			{#if body}
				<div class="message-body">
					{@render body()}
				</div>
			{/if}
			{#if hasAction || hasDetails}
				<div class="message-footer">
					{#if hasDetails}
						<details class="message-details">
							<summary>
								<span class="details-chevron" aria-hidden="true">
									<ChevronRightIcon />
								</span>
								Details
							</summary>
							<div class="message-details-content">
								<p class="message-details-value">{details}</p>
								<div class="message-details-controls">
									<Button
										label={copied ? "Copied" : "Copy"}
										icon={copied ? CopyCheckIcon : CopyIcon}
										onclick={() => void copyDetails()}
									/>
									{#if copyError}
										<span class="message-details-error" role="alert">{copyError}</span>
									{/if}
								</div>
							</div>
						</details>
					{/if}
					{#if action}
						<div class="action-row">
							{@render action()}
						</div>
					{/if}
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
		padding: var(--spacing-md) var(--spacing-lg);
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

	.message-body {
		margin-top: var(--spacing-sm);
		min-width: 0;
	}

	.message-footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--spacing-sm) var(--spacing-md);
		margin-top: var(--spacing-sm);
		min-width: 0;
	}

	.message-footer:has(.message-details[open]) {
		align-items: flex-start;
	}

	.content-column.v-stack-sm > .message-body,
	.content-column.v-stack-sm > .message-footer {
		margin-top: 0;
	}

	.message-details {
		flex: 1 1 auto;
		min-width: 0;
	}

	.message-details > summary {
		display: inline-flex;
		align-items: center;
		gap: var(--spacing-xs);
		box-sizing: border-box;
		min-height: var(--height-button);
		padding: 0 var(--spacing-xs);
		margin-inline-start: calc(var(--spacing-xs) * -1);
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		cursor: pointer;
		font-weight: var(--font-weight-medium);
		list-style: none;
	}

	.message-details > summary::-webkit-details-marker {
		display: none;
	}

	.message-details > summary:focus-visible {
		border-color: var(--color-focus);
	}

	.details-chevron {
		display: inline-flex;
		flex: none;
		transition: transform var(--transition-view-duration) var(--transition-view-easing);
	}

	.details-chevron :global(svg) {
		display: block;
	}

	.message-details[open] > summary .details-chevron {
		transform: rotate(90deg);
	}

	.message-details-content {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--spacing-xs);
		padding-block: var(--spacing-xs) var(--spacing-sm);
		min-width: 0;
	}

	.message-details-value {
		margin: 0;
		max-height: calc(var(--spacing-xl) * 5);
		overflow-y: auto;
		overscroll-behavior: contain;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
		font-size: var(--font-size-sm);
		line-height: var(--line-height-prose);
		color: inherit;
	}

	.message-details-controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--spacing-sm);
		min-width: 0;
	}

	.message-details-error {
		font-size: var(--font-size-sm);
		color: inherit;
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

	@media (prefers-reduced-motion: reduce) {
		.icon-column[data-loading="true"] :global(svg) {
			animation: none;
		}

		.details-chevron {
			transition: none;
		}
	}

	/* Filled severity: styles/src/severity.css */
</style>
