import type { Attachment } from "svelte/attachments";

const SHOW_DELAY_MS = 400;
const ARROW_SIZE_PX = 8;

type FloatingModule = typeof import("@floating-ui/dom");

/**
 * `@floating-ui/dom` is only needed once a tooltip is shown, so it is loaded
 * on demand (~16 KB) instead of shipping with every page.
 */
let floatingModule: Promise<FloatingModule> | undefined;

function loadFloating(): Promise<FloatingModule> {
	floatingModule ??= import("@floating-ui/dom").catch((error: unknown) => {
		// Drop the cached rejection so the next hover retries instead of
		// disabling tooltips for the rest of the session.
		floatingModule = undefined;
		throw error;
	});
	return floatingModule;
}

let nextTooltipId = 0;

function createTooltipId(): string {
	nextTooltipId += 1;
	return `tooltip-${nextTooltipId}`;
}

/**
 * Hover and focus tooltip. 400 ms hover show delay; focus shows immediately.
 * Dismiss on click / blur / mouseleave / Escape. Uses `@floating-ui/dom`
 * (already in the bits-ui graph) instead of tippy / Popper.
 */
export function tooltip(content: string | undefined): Attachment {
	return (element) => {
		if (content === undefined) return;

		let floating: HTMLDivElement | undefined;
		let arrowEl: HTMLDivElement | undefined;
		let showTimer: ReturnType<typeof setTimeout> | undefined;
		let stopAutoUpdate: (() => void) | undefined;
		let describedById: string | undefined;
		let documentKeydownAttached = false;

		function clearShowTimer() {
			if (showTimer === undefined) return;
			clearTimeout(showTimer);
			showTimer = undefined;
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
			stopAutoUpdate?.();
			stopAutoUpdate = undefined;
			removeDocumentKeydown();
			removeDescribedBy();
			floating?.remove();
			floating = undefined;
			arrowEl = undefined;
		}

		const updatePosition = async (floatingLib: FloatingModule) => {
			const tip = floating;
			const arrow = arrowEl;
			if (tip === undefined || arrow === undefined) return;

			const { x, y, placement, middlewareData } = await floatingLib.computePosition(
				element,
				tip,
				{
					// Start-aligned: full-width labels/triggers would otherwise
					// center the tip in the middle of the lane (far from the text).
					placement: "top-start",
					strategy: "fixed",
					middleware: [
						floatingLib.offset(ARROW_SIZE_PX),
						floatingLib.flip(),
						floatingLib.shift({ padding: 8 }),
						floatingLib.arrow({ element: arrow, padding: 4 }),
					],
				},
			);

			// The tooltip may have been hidden or replaced while computePosition
			// was pending; never touch detached nodes.
			if (floating !== tip || arrowEl !== arrow) return;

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
			Object.assign(arrow.style, {
				left: arrowData?.x != null ? `${arrowData.x}px` : "",
				top: arrowData?.y != null ? `${arrowData.y}px` : "",
				right: "",
				bottom: "",
				[staticSide]: `${-ARROW_SIZE_PX / 2}px`,
			});
		};

		const show = () => {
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
			box.textContent = content;

			const arrow = document.createElement("div");
			arrow.className = "tooltip-arrow";
			arrow.setAttribute("aria-hidden", "true");

			tip.append(box, arrow);
			floating = tip;
			arrowEl = arrow;
			document.body.appendChild(tip);
			addDescribedBy(id);

			if (!documentKeydownAttached) {
				document.addEventListener("keydown", onDocumentKeydown);
				documentKeydownAttached = true;
			}

			void loadFloating()
				.then((floatingLib) => {
					// The pointer may have left and a new tip been created
					// while the module was loading, so check this show's node
					// rather than the shared `floating` reference.
					if (floating !== tip || arrowEl !== arrow) return;
					stopAutoUpdate = floatingLib.autoUpdate(element, tip, () => {
						void updatePosition(floatingLib);
					});
				})
				.catch(() => {
					if (floating === tip) hide();
				});
		};

		function scheduleShow() {
			clearShowTimer();
			showTimer = setTimeout(show, SHOW_DELAY_MS);
		}

		function dismiss() {
			hide();
		}

		function onFocus() {
			clearShowTimer();
			show();
		}

		function onElementKeydown(event: Event) {
			if ((event as KeyboardEvent).key === "Escape") dismiss();
		}

		element.addEventListener("mouseenter", scheduleShow);
		element.addEventListener("mouseleave", dismiss);
		element.addEventListener("click", dismiss);
		element.addEventListener("focus", onFocus);
		element.addEventListener("blur", dismiss);
		element.addEventListener("keydown", onElementKeydown);

		return () => {
			element.removeEventListener("mouseenter", scheduleShow);
			element.removeEventListener("mouseleave", dismiss);
			element.removeEventListener("click", dismiss);
			element.removeEventListener("focus", onFocus);
			element.removeEventListener("blur", dismiss);
			element.removeEventListener("keydown", onElementKeydown);
			hide();
		};
	};
}
