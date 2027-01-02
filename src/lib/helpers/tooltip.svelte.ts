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

interface InteractionTracker {
	isPointer: boolean;
	users: number;
	handlePointerDown: () => void;
	handleKeyDown: () => void;
}

const interactionTrackers = new WeakMap<Document, InteractionTracker>();

function createTooltipId(): string {
	nextTooltipId += 1;
	return `tooltip-${nextTooltipId}`;
}

/**
 * Tracks the last input type per document so pointer-triggered focus (including
 * focus returning to a trigger after a dialog or menu closes) never opens a
 * tooltip. Keyboard input switches it back.
 */
function trackInteraction(doc: Document): () => void {
	let tracker = interactionTrackers.get(doc);
	if (tracker === undefined) {
		const nextTracker: InteractionTracker = {
			isPointer: false,
			users: 0,
			handlePointerDown: () => {
				nextTracker.isPointer = true;
			},
			handleKeyDown: () => {
				nextTracker.isPointer = false;
			},
		};
		doc.addEventListener("pointerdown", nextTracker.handlePointerDown, true);
		doc.addEventListener("keydown", nextTracker.handleKeyDown, true);
		interactionTrackers.set(doc, nextTracker);
		tracker = nextTracker;
	}

	const current = tracker;
	current.users += 1;
	return () => {
		current.users -= 1;
		if (current.users > 0) return;
		doc.removeEventListener("pointerdown", current.handlePointerDown, true);
		doc.removeEventListener("keydown", current.handleKeyDown, true);
		interactionTrackers.delete(doc);
	};
}

function isLastInteractionPointer(doc: Document): boolean {
	return interactionTrackers.get(doc)?.isPointer ?? false;
}

/**
 * Hover and keyboard-focus tooltip with a 400 ms show delay. Dismiss on
 * pointer down / click / blur / pointer leave / Escape / outside press / scroll
 * / dialog close. The pointer may move onto the tooltip without dismissing it
 * (WCAG 1.4.13). Uses `@floating-ui/dom`, already in the bits-ui graph, so
 * there is no second positioning dependency.
 */
export function tooltip(content: string | undefined): Attachment {
	return (element) => {
		if (content === undefined) return;

		const doc = element.ownerDocument;
		const win = doc.defaultView;
		const dialog = element.closest("dialog");

		let floating: HTMLDivElement | undefined;
		let arrowEl: HTMLDivElement | undefined;
		let showTimer: ReturnType<typeof setTimeout> | undefined;
		let hideTimer: ReturnType<typeof setTimeout> | undefined;
		let stopAutoUpdate: (() => void) | undefined;
		let describedById: string | undefined;
		let removeOpenListeners: (() => void) | undefined;
		let removePointerUpListener: (() => void) | undefined;
		let hovered = false;
		let focused = false;
		let tipHovered = false;
		let pointerDown = false;
		let hasPointerMoveOpened = false;
		let cleaned = false;

		const stopTrackingInteraction = trackInteraction(doc);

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

		function clearPointerUpListener() {
			removePointerUpListener?.();
			removePointerUpListener = undefined;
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

		function addGlobalListeners() {
			if (removeOpenListeners !== undefined) return;

			const onDocumentKeydown = (event: KeyboardEvent) => {
				if (event.key === "Escape") dismiss();
			};
			const onDocumentPointerDown = (event: PointerEvent) => {
				const target = event.target;
				if (
					target instanceof Node &&
					(element.contains(target) || floating?.contains(target))
				) {
					return;
				}
				dismiss();
			};
			const onDocumentScroll = (event: Event) => {
				const target = event.target;
				if (!(target instanceof Node)) return;
				if (target === doc || target.contains(element)) dismiss();
			};
			const onWindowBlur = () => dismiss();

			doc.addEventListener("keydown", onDocumentKeydown);
			doc.addEventListener("pointerdown", onDocumentPointerDown, true);
			doc.addEventListener("scroll", onDocumentScroll, true);
			win?.addEventListener("blur", onWindowBlur);
			removeOpenListeners = () => {
				doc.removeEventListener("keydown", onDocumentKeydown);
				doc.removeEventListener("pointerdown", onDocumentPointerDown, true);
				doc.removeEventListener("scroll", onDocumentScroll, true);
				win?.removeEventListener("blur", onWindowBlur);
				removeOpenListeners = undefined;
			};
		}

		function isTriggerAvailable(): boolean {
			if (!element.isConnected) return false;
			if (element.closest("dialog:not([open])") !== null) return false;
			if (element.closest("[hidden]") !== null) return false;
			if (
				typeof element.checkVisibility === "function" &&
				!element.checkVisibility()
			) {
				return false;
			}
			return true;
		}

		function hide() {
			clearShowTimer();
			clearHideTimer();
			stopAutoUpdate?.();
			stopAutoUpdate = undefined;
			removeOpenListeners?.();
			removeDescribedBy();
			floating?.removeEventListener("mouseenter", onTipEnter);
			floating?.removeEventListener("mouseleave", onTipLeave);
			floating?.remove();
			floating = undefined;
			arrowEl = undefined;
			tipHovered = false;
		}

		function dismiss() {
			hovered = false;
			focused = false;
			hide();
		}

		async function updatePosition() {
			const tip = floating;
			const arrowNode = arrowEl;
			if (tip === undefined || arrowNode === undefined) return;
			if (!isTriggerAvailable()) {
				dismiss();
				return;
			}

			const position = await computePosition(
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
			).catch(() => undefined);
			// Never leave an unpositioned tooltip mounted if layout fails.
			if (position === undefined) {
				dismiss();
				return;
			}
			const { x, y, placement, middlewareData } = position;

			// The tooltip may have been hidden or replaced while computePosition
			// was pending; never touch detached nodes.
			if (floating !== tip || arrowEl !== arrowNode) return;
			if (!isTriggerAvailable()) {
				dismiss();
				return;
			}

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
				// oxlint-disable-next-line eslint/eqeqeq -- floating-ui uses null and undefined
				left: arrowData?.x != null ? `${arrowData.x}px` : "",
				// oxlint-disable-next-line eslint/eqeqeq -- floating-ui uses null and undefined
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
			if (!isTriggerAvailable() || !doc.hasFocus()) {
				hovered = false;
				focused = false;
				hasPointerMoveOpened = false;
				return;
			}
			clearShowTimer();

			const id = createTooltipId();
			const tip = doc.createElement("div");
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

			const box = doc.createElement("div");
			box.className = "tooltip";
			box.textContent = content ?? "";

			const arrowNode = doc.createElement("div");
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
			const host = element.closest("dialog[open]") ?? doc.body ?? doc.documentElement;
			host.appendChild(tip);
			addDescribedBy(id);
			addGlobalListeners();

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

		function isInitialDialogFocus(event: FocusEvent): boolean {
			const openDialog = element.closest("dialog[open]");
			if (!openDialog) return false;
			const related = event.relatedTarget;
			return !(related instanceof Node && openDialog.contains(related));
		}

		function isFocusReturningFromClosedDialog(event: FocusEvent): boolean {
			const related = event.relatedTarget;
			return (
				related instanceof Element &&
				related.closest("dialog:not([open])") !== null
			);
		}

		function onFocus(event: Event) {
			const focusEvent = event as FocusEvent;
			if (isInitialDialogFocus(focusEvent)) return;
			if (isFocusReturningFromClosedDialog(focusEvent)) return;
			if (pointerDown || isLastInteractionPointer(doc)) return;
			focused = true;
			scheduleShow();
		}

		function onBlur() {
			focused = false;
			scheduleHide();
		}

		function onPointerMove(event: Event) {
			const pointerEvent = event as PointerEvent;
			if (pointerEvent.pointerType === "touch") return;
			if (hasPointerMoveOpened) return;
			hasPointerMoveOpened = true;
			hovered = true;
			scheduleShow();
		}

		function onPointerLeave(event: Event) {
			const pointerEvent = event as PointerEvent;
			if (pointerEvent.pointerType === "touch") return;
			hasPointerMoveOpened = false;
			hovered = false;
			scheduleHide();
		}

		function onPointerDown(event: Event) {
			const pointerEvent = event as PointerEvent;
			pointerDown = true;
			if (pointerEvent.pointerType !== "touch") hasPointerMoveOpened = true;
			clearPointerUpListener();
			const onPointerUp = () => {
				pointerDown = false;
				clearPointerUpListener();
			};
			doc.addEventListener("pointerup", onPointerUp, { once: true });
			removePointerUpListener = () => {
				doc.removeEventListener("pointerup", onPointerUp);
			};
			dismiss();
		}

		function onClick() {
			dismiss();
		}

		function onElementKeydown(event: Event) {
			if ((event as KeyboardEvent).key === "Escape") dismiss();
		}

		function onDialogClose() {
			dismiss();
		}

		element.addEventListener("pointermove", onPointerMove);
		element.addEventListener("pointerleave", onPointerLeave);
		element.addEventListener("pointerdown", onPointerDown);
		element.addEventListener("click", onClick);
		element.addEventListener("focus", onFocus);
		element.addEventListener("blur", onBlur);
		element.addEventListener("keydown", onElementKeydown);
		dialog?.addEventListener("close", onDialogClose);

		return () => {
			if (cleaned) return;
			cleaned = true;
			element.removeEventListener("pointermove", onPointerMove);
			element.removeEventListener("pointerleave", onPointerLeave);
			element.removeEventListener("pointerdown", onPointerDown);
			element.removeEventListener("click", onClick);
			element.removeEventListener("focus", onFocus);
			element.removeEventListener("blur", onBlur);
			element.removeEventListener("keydown", onElementKeydown);
			dialog?.removeEventListener("close", onDialogClose);
			clearPointerUpListener();
			dismiss();
			stopTrackingInteraction();
		};
	};
}
