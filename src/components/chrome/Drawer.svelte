<script module lang="ts">
	let supportsTopLayerExit: boolean | undefined;

	function canTransitionDisplay(): boolean {
		if (
			!window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
			!document.body
		) {
			return false;
		}
		const probe = document.createElement("div");
		probe.style.cssText =
			"transition: display 1s allow-discrete !important; display: block;";
		document.body.appendChild(probe);
		void getComputedStyle(probe).display;
		probe.style.display = "none";
		const supported = getComputedStyle(probe).display === "block";
		probe.remove();
		return supported;
	}

	function topLayerExitSupported(): boolean {
		if (supportsTopLayerExit !== undefined) return supportsTopLayerExit;
		supportsTopLayerExit =
			window.CSS?.supports?.("overlay", "auto") === true &&
			canTransitionDisplay();
		return supportsTopLayerExit;
	}
</script>

<script lang="ts">
	import type { Snippet } from "svelte";
	import { trapTabKey } from "../../lib/helpers/focusTrap.js";
	import { setDialogPortalTarget } from "../../lib/helpers/dialogPortalTarget.js";

	type Props = {
		open: boolean;
		id: string;
		label: string;
		variant?: "sheet" | "full" | "side";
		side?: "left" | "right";
		onClose: () => void;
		children: Snippet;
		class?: string | undefined;
	};

	let {
		open,
		id,
		label,
		variant = "sheet",
		side = "left",
		onClose,
		children,
		class: className,
	}: Props = $props();

	let dialog = $state<HTMLDialogElement | null>(null);
	let opener: HTMLElement | null = null;
	let closeToken = 0;
	setDialogPortalTarget(() => dialog);

	function restoreFocus(): void {
		const target = opener;
		opener = null;
		if (target?.isConnected) target.focus({ preventScroll: true });
	}

	function finishClose(element: HTMLDialogElement, token: number): void {
		if (token !== closeToken || open) return;
		element.removeAttribute("data-closing");
		element.close();
		restoreFocus();
	}

	function beginClose(element: HTMLDialogElement): void {
		const token = ++closeToken;
		if (topLayerExitSupported() || typeof element.getAnimations !== "function") {
			finishClose(element, token);
			return;
		}
		element.setAttribute("data-closing", "");
		const animations = element.getAnimations();
		if (animations.length === 0) {
			finishClose(element, token);
			return;
		}
		void Promise.allSettled(animations.map((animation) => animation.finished)).then(
			() => finishClose(element, token),
		);
	}

	$effect(() => {
		const element = dialog;
		if (!element) return;

		if (open) {
			closeToken += 1;
			if (element.hasAttribute("data-closing")) {
				element.removeAttribute("data-closing");
			} else if (!element.open) {
				opener =
					document.activeElement instanceof HTMLElement
						? document.activeElement
						: null;
				element.show();
				element
					.querySelector<HTMLElement>(
						'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
					)
					?.focus({ preventScroll: true });
			}
		} else if (element.open && !element.hasAttribute("data-closing")) {
			beginClose(element);
		}
	});

	function handleKeydown(event: KeyboardEvent): void {
		if (!open) return;
		if (event.key === "Tab" && dialog) {
			trapTabKey(event, dialog);
			return;
		}
		if (event.key === "Escape") {
			event.preventDefault();
			onClose();
		}
	}

	function handleClose(): void {
		if (open) onClose();
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<dialog
	{id}
	class={["drawer", `drawer-${variant}`, className]}
	data-side={variant === "side" ? side : undefined}
	aria-label={label}
	bind:this={dialog}
	onclose={handleClose}
>
	{@render children()}
</dialog>

<style>
	.drawer {
		margin: 0;
		padding: 0;
		border: 0;
		background-color: var(--color-bg-primary);
		color: var(--color-text-primary);
		pointer-events: auto;
	}

	.drawer-sheet {
		position: fixed;
		inset: auto 0 calc(var(--height-footer) + env(safe-area-inset-bottom, 0px));
		z-index: var(--z-index-drawer);
		width: 100%;
		max-width: 100%;
		max-height: var(--height-bottom-drawer);
		border-top: var(--border-default);
		overscroll-behavior: contain;
		opacity: 0;
		transform: translateY(var(--spacing-md));
		transition-property: opacity, transform, display, overlay;
		transition-duration: var(--transition-drawer-duration);
		transition-timing-function: var(--transition-drawer-easing);
		transition-behavior: allow-discrete;
		will-change: opacity, transform;
	}

	.drawer-sheet[open]:not([data-closing]) {
		opacity: 1;
		transform: translateY(0);
	}

	@starting-style {
		.drawer-sheet[open]:not([data-closing]) {
			opacity: 0;
			transform: translateY(var(--spacing-md));
		}
	}

	.drawer-full {
		position: fixed;
		inset: 0;
		z-index: var(--z-index-shell);
		width: 100vw;
		max-width: none;
		max-height: none;
		height: 100dvh;
	}

	.drawer-full[open] {
		display: flex;
		flex-direction: column;
	}

	.drawer-side {
		position: fixed;
		inset: 0 auto 0 0;
		z-index: var(--z-index-drawer);
		width: min(var(--width-drawer), 100vw);
		max-width: none;
		max-height: none;
		height: 100dvh;
		border-right: var(--border-default);
	}

	.drawer-side[data-side="right"] {
		inset: 0 0 0 auto;
		border-right: 0;
		border-left: var(--border-default);
	}

	.drawer-side[open] {
		display: flex;
		flex-direction: column;
	}
</style>
