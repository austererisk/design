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
	setDialogPortalTarget(() => dialog);

	$effect(() => {
		const element = dialog;
		if (!element) return;

		if (open && !element.open) {
			opener =
				document.activeElement instanceof HTMLElement
					? document.activeElement
					: null;
			element.show();
			element
				.querySelector<HTMLElement>(
					'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
				)
				?.focus();
		} else if (!open && element.open) {
			element.close();
			const target = opener;
			opener = null;
			if (target?.isConnected) target.focus();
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
