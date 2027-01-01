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

