<script lang="ts" module>
	import type { StackItemProps } from "@svelte-put/async-stack";
	import CancelIcon from "@tabler/icons-svelte-runes/icons/x";

	export type AlertResolution = {
		reason: string;
		confirmed?: boolean | undefined;
	};

	export type AlertProps = StackItemProps<AlertResolution> & {
		content?: string | undefined;
		title?: string | undefined;
		description?: string | undefined;
		confirmLabel?: string | undefined;
		cancelLabel?: string | undefined;
		/** When false, only the confirm action is shown. Close and timeout stay unconfirmed. */
		showCancel?: boolean | undefined;
		onConfirm?: (() => void) | undefined;
	};
</script>

<script lang="ts">
	import { fly } from "svelte/transition";
	import { defaultTransitionTime } from "../../lib/helpers/transitions.js";
	import { tooltip } from "../../lib/helpers/tooltip.svelte.js";
	import type { AlertVariant } from "../../lib/types/ui.js";
	import Button from "../../primitives/buttons/Button.svelte";
	import Spacer from "../../primitives/Spacer.svelte";

	let {
		content = "Placeholder",
		title = "",
		description = "",
		confirmLabel,
		cancelLabel = "No",
		showCancel = true,
		onConfirm,
		item,
	}: AlertProps = $props();

	// oxlint-disable-next-line eslint/eqeqeq -- intentional nullish check
	const isConfirm = $derived(confirmLabel != null || onConfirm != null);
	const variant = $derived(item.config.variant as AlertVariant);
	// StackItem.progress is not reactive. Read once so the bar starts at the time already elapsed.
	// svelte-ignore state_referenced_locally
	const showProgress = item.config.timeout > 0;
	// svelte-ignore state_referenced_locally
	const playProgress = Math.min(1, Math.max(0, item.progress ?? 0));
	// svelte-ignore state_referenced_locally
	const playSpeed = showProgress ? `${(1 - playProgress) * item.config.timeout}ms` : "0ms";

	let hovered = $state(false);
	let focused = $state(false);
	let paused = false;
	let alertElement = $state<HTMLElement>();

	function syncTimer() {
		const shouldPause = hovered || focused;
		if (shouldPause === paused) return;
		paused = shouldPause;
		alertElement?.style.setProperty("--play-state", paused ? "paused" : "running");
		if (paused) item.pause();
		else item.resume();
	}

	function handleMouseEnter() {
		hovered = true;
		syncTimer();
	}

	function handleMouseLeave() {
		hovered = false;
		syncTimer();
	}

	function handleFocusIn() {
		focused = true;
		syncTimer();
	}

	/** Keep the timer paused while focus moves between controls inside the alert. */
	function handleFocusOut(event: FocusEvent) {
		const next = event.relatedTarget;
		if (
			next instanceof Node &&
			event.currentTarget instanceof Node &&
			event.currentTarget.contains(next)
		) {
			return;
		}
		focused = false;
		syncTimer();
	}

	function dismiss(confirmed = false) {
		if (isConfirm) {
			item.resolve({ reason: "dismissed", confirmed });
			return;
		}
		item.resolve({ reason: "popped from within component" });
	}

	function onYes() {
		onConfirm?.();
		dismiss(true);
	}

	const reducedMotion =
		typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
	const enterTransition = reducedMotion
		? { duration: 0 }
		: { duration: defaultTransitionTime, y: -20 };
</script>

<div
	class="alert-wrapper"
	in:fly|global={enterTransition}
>
	<div
		bind:this={alertElement}
		class="alert"
		data-severity={variant}
		data-kind={isConfirm ? "confirmation" : "notice"}
		role={isConfirm ? "group" : undefined}
		style:--play-progress={playProgress}
		style:--play-speed={playSpeed}
		onmouseenter={handleMouseEnter}
		onmouseleave={handleMouseLeave}
		onfocusin={handleFocusIn}
		onfocusout={handleFocusOut}
	>
		{#if isConfirm}
			<div class="alert-copy">
				{#if title}
					<p class="alert-title">{title}</p>
				{/if}
				{#if description}
					<p class="alert-description">{description}</p>
				{/if}
			</div>
			<div class="alert-actions h-stack-sm">
				{#if showCancel}
					<Button variant="text" label={cancelLabel} onclick={() => dismiss(false)} />
				{/if}
				<Button variant="text" label={confirmLabel ?? "Yes"} onclick={onYes} />
			</div>
		{:else}
			{content}
			<Spacer />
		{/if}
		<button
			type="button"
			class="alert-close"
			onclick={() => dismiss(false)}
			aria-label="Close"
			{@attach tooltip("Close")}
		>
			<CancelIcon />
		</button>
		{#if showProgress}
			<div class="alert-progress" aria-hidden="true"></div>
		{/if}
	</div>
</div>

<style>
	.alert-wrapper {
		pointer-events: auto;
	}

	.alert {
		position: relative;
		display: flex;
		gap: var(--spacing-sm);
		padding: var(--spacing-sm) var(--spacing-md);
		font-size: var(--font-size-md);
		border-radius: var(--border-radius);
		border-width: var(--border-width);
		border-style: solid;
		overflow: hidden;

		--after-background-color: var(--color-bg-secondary);
		--after-radius: var(--border-radius);
	}

	.alert[data-kind="notice"] {
		align-items: center;
		justify-content: space-between;
		font-weight: var(--font-weight-medium);
	}

	.alert[data-kind="confirmation"] {
		flex-direction: column;
		align-items: stretch;
		max-width: min(24rem, calc(100vw - var(--spacing-md) * 2));
		padding-inline-end: calc(var(--spacing-md) + var(--icon-size-default));
	}

	.alert::before {
		content: "";
		position: absolute;
		inset: 0;
		border-radius: var(--after-radius);
		background-color: var(--after-background-color);
		z-index: var(--z-index-behind);
	}

	.alert-progress {
		position: absolute;
		z-index: var(--z-index-raised);
		inset-inline: 0;
		inset-block-end: 0;
		height: calc(var(--border-width) * 3);
		background: currentColor;
		pointer-events: none;
		transform-origin: inline-start;
		transform: scaleX(calc(1 - var(--play-progress, 0)));
		animation: progress var(--play-speed) linear forwards;
		animation-play-state: var(--play-state, running);
	}

	.alert-title {
		margin: 0;
		font-weight: var(--font-weight-semibold);
		color: var(--color-text-primary);
	}

	.alert-description {
		margin: 0;
		font-weight: var(--font-weight-normal);
		font-size: var(--font-size-sm);
		color: var(--color-text-secondary);
	}

	.alert-actions {
		justify-content: flex-end;
		flex-wrap: wrap;
	}

	.alert-close {
		all: unset;
		cursor: pointer;
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
	}

	.alert-close:focus-visible {
		border-color: var(--color-focus);
	}

	.alert[data-kind="confirmation"] .alert-close {
		position: absolute;
		top: var(--spacing-sm);
		inset-inline-end: var(--spacing-sm);
	}

	.alert-close:hover {
		opacity: var(--opacity-hover);
	}

	/* Filled severity: styles/src/severity.css */

	@keyframes progress {
		to {
			transform: scaleX(0);
		}
	}
</style>
