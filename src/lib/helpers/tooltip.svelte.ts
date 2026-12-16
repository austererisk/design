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

/**
 * Hover tooltip (mouseenter only — not focus). 400 ms show delay; dismiss on
 * click / blur / mouseleave. Uses `@floating-ui/dom` (already in the bits-ui
 * graph) instead of tippy / Popper.
 */
export function tooltip(content: string | undefined): Attachment {
	return (element) => {
		if (content === undefined) return;

		let floating: HTMLDivElement | undefined;
		let arrowEl: HTMLDivElement | undefined;
		let showTimer: ReturnType<typeof setTimeout> | undefined;
		let stopAutoUpdate: (() => void) | undefined;

		const clearShowTimer = () => {
			if (showTimer === undefined) return;
			clearTimeout(showTimer);
			showTimer = undefined;
		};

		const hide = () => {
			clearShowTimer();
			stopAutoUpdate?.();
			stopAutoUpdate = undefined;
			floating?.remove();
			floating = undefined;
			arrowEl = undefined;
		};

		const updatePosition = async (floatingLib: FloatingModule) => {
			if (floating === undefined || arrowEl === undefined) return;

			const { x, y, placement, middlewareData } = await floatingLib.computePosition(
				element,
				floating,
				{
					// Start-aligned: full-width labels/triggers would otherwise
					// center the tip in the middle of the lane (far from the text).
					placement: "top-start",
					strategy: "fixed",
					middleware: [
						floatingLib.offset(ARROW_SIZE_PX),
						floatingLib.flip(),
						floatingLib.shift({ padding: 8 }),
						floatingLib.arrow({ element: arrowEl, padding: 4 }),
					],
				},
			);

			Object.assign(floating.style, {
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
			Object.assign(arrowEl.style, {
				left: arrowData?.x != null ? `${arrowData.x}px` : "",
				top: arrowData?.y != null ? `${arrowData.y}px` : "",
				right: "",
				bottom: "",
				[staticSide]: `${-ARROW_SIZE_PX / 2}px`,
			});
		};

		const show = () => {
			if (floating !== undefined) return;

			floating = document.createElement("div");
			floating.setAttribute("role", "tooltip");
			Object.assign(floating.style, {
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

			arrowEl = document.createElement("div");
			arrowEl.className = "tooltip-arrow";
			arrowEl.setAttribute("aria-hidden", "true");

			floating.append(box, arrowEl);
			document.body.appendChild(floating);

			const tip = floating;
			void loadFloating()
				.then((floatingLib) => {
					// The pointer may have left and a new tip been created
					// while the module was loading, so check this show's node
					// rather than the shared `floating` reference.
					if (floating !== tip) return;
					stopAutoUpdate = floatingLib.autoUpdate(element, floating, () => {
						void updatePosition(floatingLib);
					});
				})
				.catch(() => {
					if (floating === tip) hide();
				});
		};

		const scheduleShow = () => {
			clearShowTimer();
			showTimer = setTimeout(show, SHOW_DELAY_MS);
		};

		const dismiss = () => {
			hide();
		};

		element.addEventListener("mouseenter", scheduleShow);
		element.addEventListener("mouseleave", dismiss);
		element.addEventListener("click", dismiss);
		element.addEventListener("blur", dismiss);

		return () => {
			element.removeEventListener("mouseenter", scheduleShow);
			element.removeEventListener("mouseleave", dismiss);
			element.removeEventListener("click", dismiss);
			element.removeEventListener("blur", dismiss);
			hide();
		};
	};
}
