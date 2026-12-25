import { tick } from "svelte";
import { trapTabKey } from "./focusTrap.js";

const MOBILE_SHELL_QUERY = "(max-width: 1024px)";

export function useMobilePaneFocus(options: {
	open: () => boolean;
	panel: () => HTMLElement | null;
	onClose: () => void;
}): void {
	$effect(() => {
		const open = options.open();
		const panel = options.panel();
		if (!open || !panel) return;
		const pane: HTMLElement = panel;
		if (typeof window === "undefined" || typeof document === "undefined") return;

		const media = window.matchMedia(MOBILE_SHELL_QUERY);
		let active = false;
		let opener: HTMLElement | null = null;

		function focusFirst(): void {
			if (!active || !pane.isConnected) return;
			pane
				.querySelector<HTMLElement>(
					'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
				)
				?.focus();
		}

		function activate(): void {
			if (active || !media.matches) return;
			active = true;
			opener =
				document.activeElement instanceof HTMLElement
					? document.activeElement
					: null;
			void tick().then(focusFirst);
		}

		function deactivate(restoreFocus: boolean): void {
			if (!active) return;
			active = false;
			const target = opener;
			opener = null;
			if (restoreFocus && target?.isConnected) {
				void tick().then(() => {
					if (target.isConnected) target.focus();
				});
			}
		}

		function onChange(): void {
			if (media.matches) activate();
			else deactivate(false);
		}

		function onKeydown(event: KeyboardEvent): void {
			if (!active || !media.matches) return;
			if (event.key === "Tab") {
				trapTabKey(event, pane);
				return;
			}
			if (event.key === "Escape") {
				event.preventDefault();
				options.onClose();
			}
		}

		activate();
		media.addEventListener("change", onChange);
		window.addEventListener("keydown", onKeydown);

		return () => {
			media.removeEventListener("change", onChange);
			window.removeEventListener("keydown", onKeydown);
			deactivate(true);
		};
	});
}
