import type { Attachment } from "svelte/attachments";
import {
	arrow,
	autoUpdate,
	computePosition,
	flip,
	offset,
	shift,
} from "@floating-ui/dom";

const SHOW_DELAY_MS = 400;
const HIDE_DELAY_MS = 120;
const ARROW_SIZE_PX = 8;

let nextTooltipId = 0;

function createTooltipId(): string {
	nextTooltipId += 1;
	return `tooltip-${nextTooltipId}`;
}

/**
 * Hover and keyboard-focus tooltip with a 400 ms show delay. Dismiss on click /
 * blur / pointer leave / Escape. The pointer may move onto the tooltip without
 * dismissing it (WCAG 1.4.13). Uses `@floating-ui/dom`, already in the bits-ui
 * graph, so there is no second positioning dependency.
 */
export function tooltip(content: string | undefined): Attachment {
	return (element) => {
		if (content === undefined) return;

		let floating: HTMLDivElement | undefined;
		let arrowEl: HTMLDivElement | undefined;
		let showTimer: ReturnType<typeof setTimeout> | undefined;
		let hideTimer: ReturnType<typeof setTimeout> | undefined;
		let stopAutoUpdate: (() => void) | undefined;
		let describedById: string | undefined;
		let documentKeydownAttached = false;
		let hovered = false;
		let focused = false;
		let tipHovered = false;

		function clearShowTimer() {
			if (showTimer === undefined) return;
			clearTimeout(showTimer);
			showTimer = undefined;
		}

		function clearHideTimer() {
			if (hideTimer === undefined) return;
			clearTimeout(hideTimer);
			hideTimer = undefined;
		}

		function addDescribedBy(id: string) {
			const existing = element.getAttribute("aria-describedby");
			const tokens = existing?.split(/\s+/).filter(Boolean) ?? [];
			if (!tokens.includes(id)) tokens.push(id);
			element.setAttribute("aria-describedby", tokens.join(" "));
			describedById = id;
		}

		function removeDescribedBy() {
			if (describedById === undefined) return;
			const id = describedById;
			describedById = undefined;
			const existing = element.getAttribute("aria-describedby");
			if (existing === null) return;
			const remaining = existing.split(/\s+/).filter((token) => token && token !== id);
			if (remaining.length > 0) {
				element.setAttribute("aria-describedby", remaining.join(" "));
			} else {
				element.removeAttribute("aria-describedby");
			}
		}

		function removeDocumentKeydown() {
			if (!documentKeydownAttached || typeof document === "undefined") return;
			document.removeEventListener("keydown", onDocumentKeydown);
			documentKeydownAttached = false;
		}

		function onDocumentKeydown(event: KeyboardEvent) {
			if (event.key === "Escape") hide();
		}

		function hide() {
			clearShowTimer();
			clearHideTimer();
			stopAutoUpdate?.();
			stopAutoUpdate = undefined;
			removeDocumentKeydown();
			removeDescribedBy();
			floating?.remove();
			floating = undefined;
			arrowEl = undefined;
			tipHovered = false;
		}

		async function updatePosition() {
			const tip = floating;
			const arrowNode = arrowEl;
			if (tip === undefined || arrowNode === undefined) return;

			const { x, y, placement, middlewareData } = await computePosition(
				element,
				tip,
				{
					// Start-aligned: full-width labels/triggers would otherwise
					// center the tip in the middle of the lane (far from the text).
					placement: "top-start",
					strategy: "fixed",
					middleware: [
						offset(ARROW_SIZE_PX),
						flip(),
						shift({ padding: 8 }),
						arrow({ element: arrowNode, padding: 4 }),
					],
				},
			);

			// The tooltip may have been hidden or replaced while computePosition
			// was pending; never touch detached nodes.
			if (floating !== tip || arrowEl !== arrowNode) return;

			Object.assign(tip.style, {
				left: `${x}px`,
				top: `${y}px`,
				// The tip is appended at 0,0 and the module load can take a
				// frame or more, so reveal it only once it has a position.
				visibility: "visible",
			});

			const side = placement.split("-")[0] ?? "top";
			const staticSide =
				side === "top"
					? "bottom"
					: side === "bottom"
						? "top"
						: side === "left"
							? "right"
							: "left";

			const arrowData = middlewareData.arrow;
			Object.assign(arrowNode.style, {
				left: arrowData?.x != null ? `${arrowData.x}px` : "",
				top: arrowData?.y != null ? `${arrowData.y}px` : "",
				right: "",
				bottom: "",
				[staticSide]: `${-ARROW_SIZE_PX / 2}px`,
			});
		}

		function onTipEnter() {
			tipHovered = true;
			clearHideTimer();
		}

		function onTipLeave() {
			tipHovered = false;
			scheduleHide();
		}

		function show() {
			if (floating !== undefined) return;
			if (typeof document === "undefined") return;
			clearShowTimer();

			const id = createTooltipId();
			const tip = document.createElement("div");
			tip.id = id;
			tip.setAttribute("role", "tooltip");
			Object.assign(tip.style, {
				position: "fixed",
				top: "0",
				left: "0",
				width: "max-content",
				zIndex: "var(--z-index-tooltip)",
				visibility: "hidden",
			});

			const box = document.createElement("div");
			box.className = "tooltip";
			box.textContent = content ?? "";

			const arrowNode = document.createElement("div");
			arrowNode.className = "tooltip-arrow";
			arrowNode.setAttribute("aria-hidden", "true");

			tip.append(box, arrowNode);
			tip.addEventListener("mouseenter", onTipEnter);
			tip.addEventListener("mouseleave", onTipLeave);
			floating = tip;
			arrowEl = arrowNode;
			// A native modal dialog paints in the top layer above the page, so
			// a tooltip on document.body would sit behind the dialog backdrop.
			// Keep tips for dialog content inside that dialog's top layer.
			const host = element.closest("dialog[open]") ?? document.body;
			host.appendChild(tip);
			addDescribedBy(id);

			if (!documentKeydownAttached) {
				document.addEventListener("keydown", onDocumentKeydown);
				documentKeydownAttached = true;
			}

			void updatePosition();
			stopAutoUpdate = autoUpdate(element, tip, () => {
				void updatePosition();
			});
		}

		function scheduleShow() {
			clearShowTimer();
			clearHideTimer();
			if (floating !== undefined) return;
			showTimer = setTimeout(() => {
				showTimer = undefined;
				show();
			}, SHOW_DELAY_MS);
		}

		function shouldStayHidden() {
			return !hovered && !focused && !tipHovered;
		}

		function scheduleHide() {
			clearShowTimer();
			if (floating === undefined) return;
			clearHideTimer();
			if (!shouldStayHidden()) return;
			hideTimer = setTimeout(() => {
				hideTimer = undefined;
				if (shouldStayHidden()) hide();
			}, HIDE_DELAY_MS);
		}

		function dismiss() {
			hide();
		}

		function isInitialDialogFocus(event: FocusEvent): boolean {
			const dialog = element.closest("dialog[open]");
			if (!dialog) return false;
			const related = event.relatedTarget;
			return !(related instanceof Node && dialog.contains(related));
		}

		function onFocus(event: Event) {
			if (isInitialDialogFocus(event as FocusEvent)) return;
			focused = true;
			scheduleShow();
		}

		function onBlur() {
			focused = false;
			scheduleHide();
		}

		function onMouseEnter() {
			hovered = true;
			scheduleShow();
		}

		function onMouseLeave() {
			hovered = false;
			scheduleHide();
		}

		function onElementKeydown(event: Event) {
			if ((event as KeyboardEvent).key === "Escape") dismiss();
		}

		element.addEventListener("mouseenter", onMouseEnter);
		element.addEventListener("mouseleave", onMouseLeave);
		element.addEventListener("click", dismiss);
		element.addEventListener("focus", onFocus);
		element.addEventListener("blur", onBlur);
		element.addEventListener("keydown", onElementKeydown);

		return () => {
			element.removeEventListener("mouseenter", onMouseEnter);
			element.removeEventListener("mouseleave", onMouseLeave);
			element.removeEventListener("click", dismiss);
			element.removeEventListener("focus", onFocus);
			element.removeEventListener("blur", onBlur);
			element.removeEventListener("keydown", onElementKeydown);
			hide();
		};
	};
}
