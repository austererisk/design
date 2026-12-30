import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { tooltip } from "./tooltip.svelte.js";

let cleanups: Array<() => void> = [];

function attach(element: Element, content = "Close"): () => void {
	const cleanup = tooltip(content)(element);
	if (cleanup) cleanups.push(cleanup);
	return cleanup ?? (() => {});
}

function dispatchFocus(element: Element, relatedTarget: EventTarget | null = null) {
	element.dispatchEvent(new FocusEvent("focus", { relatedTarget }));
}

function dispatchPointer(
	element: EventTarget,
	type: string,
	pointerType = "mouse",
) {
	element.dispatchEvent(new PointerEvent(type, { pointerType, bubbles: true }));
}

describe("tooltip", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		for (const cleanup of cleanups.splice(0).reverse()) cleanup();
		vi.restoreAllMocks();
		vi.useRealTimers();
		document.body.replaceChildren();
	});

	it("opens on keyboard focus outside a dialog and links aria-describedby", () => {
		const button = document.createElement("button");
		document.body.appendChild(button);
		attach(button);

		dispatchFocus(button);
		vi.advanceTimersByTime(400);
		expect(document.querySelector('[role="tooltip"]')).not.toBeNull();
		expect(button.getAttribute("aria-describedby")).toMatch(/^tooltip-/);

		button.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
		expect(button.hasAttribute("aria-describedby")).toBe(false);
	});

	it("does not open on initial focus inside a newly opened dialog", () => {
		const dialog = document.createElement("dialog");
		dialog.setAttribute("open", "");
		const button = document.createElement("button");
		dialog.appendChild(button);
		document.body.appendChild(dialog);
		attach(button);

		dispatchFocus(button);
		vi.advanceTimersByTime(400);
		expect(dialog.querySelector('[role="tooltip"]')).toBeNull();

		dispatchFocus(button, button);
		vi.advanceTimersByTime(400);
		expect(dialog.querySelector('[role="tooltip"]')).not.toBeNull();
	});

	it("opens on hover after the delay and mounts inside an open dialog", () => {
		const dialog = document.createElement("dialog");
		dialog.setAttribute("open", "");
		const button = document.createElement("button");
		dialog.appendChild(button);
		document.body.appendChild(dialog);
		attach(button);

		dispatchPointer(button, "pointermove");
		vi.advanceTimersByTime(399);
		expect(dialog.querySelector('[role="tooltip"]')).toBeNull();
		vi.advanceTimersByTime(1);
		expect(dialog.querySelector('[role="tooltip"]')).not.toBeNull();
	});

	it("stays visible while the pointer moves onto the tooltip", () => {
		const button = document.createElement("button");
		document.body.appendChild(button);
		attach(button);

		dispatchPointer(button, "pointermove");
		vi.advanceTimersByTime(400);
		const tip = document.querySelector<HTMLElement>('[role="tooltip"]')!;
		dispatchPointer(button, "pointerleave");
		tip.dispatchEvent(new MouseEvent("mouseenter"));
		vi.advanceTimersByTime(120);
		expect(document.querySelector('[role="tooltip"]')).not.toBeNull();

		tip.dispatchEvent(new MouseEvent("mouseleave"));
		vi.advanceTimersByTime(120);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
	});

	it("dismisses on blur and click", () => {
		const button = document.createElement("button");
		document.body.appendChild(button);
		attach(button);

		dispatchFocus(button);
		vi.advanceTimersByTime(400);
		button.dispatchEvent(new FocusEvent("blur"));
		vi.advanceTimersByTime(120);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();

		dispatchPointer(button, "pointermove");
		vi.advanceTimersByTime(400);
		button.dispatchEvent(new MouseEvent("click"));
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
	});

	it("cancels a pending tooltip on pointer down and ignores click focus", () => {
		const button = document.createElement("button");
		document.body.appendChild(button);
		attach(button);

		dispatchPointer(button, "pointermove");
		vi.advanceTimersByTime(200);
		dispatchPointer(button, "pointerdown");
		dispatchFocus(button);
		vi.advanceTimersByTime(500);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();

		dispatchPointer(button, "pointerup");
		button.dispatchEvent(new MouseEvent("click"));
		vi.advanceTimersByTime(500);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
	});

	it("dismisses on pointer down and waits for a fresh hover after click", () => {
		const button = document.createElement("button");
		document.body.appendChild(button);
		attach(button);

		dispatchPointer(button, "pointermove");
		vi.advanceTimersByTime(400);
		expect(document.querySelector('[role="tooltip"]')).not.toBeNull();

		dispatchPointer(button, "pointerdown");
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
		dispatchPointer(button, "pointerup");
		button.dispatchEvent(new MouseEvent("click"));
		vi.advanceTimersByTime(500);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();

		// Still over the trigger: movement must not reopen the clicked tooltip.
		dispatchPointer(button, "pointermove");
		vi.advanceTimersByTime(500);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();

		dispatchPointer(button, "pointerleave");
		dispatchPointer(button, "pointermove");
		vi.advanceTimersByTime(400);
		expect(document.querySelector('[role="tooltip"]')).not.toBeNull();
	});

	it("clears pending and open tooltips when a dialog closes", () => {
		const dialog = document.createElement("dialog");
		dialog.setAttribute("open", "");
		const button = document.createElement("button");
		dialog.appendChild(button);
		document.body.appendChild(dialog);
		attach(button);

		dispatchPointer(button, "pointermove");
		vi.advanceTimersByTime(200);
		dialog.dispatchEvent(new Event("close"));
		vi.advanceTimersByTime(500);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();

		dispatchPointer(button, "pointerleave");
		dispatchPointer(button, "pointermove");
		vi.advanceTimersByTime(400);
		expect(document.querySelector('[role="tooltip"]')).not.toBeNull();

		dialog.dispatchEvent(new Event("close"));
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
	});

	it("does not open a pending tooltip when the trigger is removed or hidden", () => {
		const removed = document.createElement("button");
		document.body.appendChild(removed);
		attach(removed);
		dispatchPointer(removed, "pointermove");
		vi.advanceTimersByTime(200);
		removed.remove();
		vi.advanceTimersByTime(500);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();

		const hidden = document.createElement("button");
		document.body.appendChild(hidden);
		attach(hidden);
		dispatchPointer(hidden, "pointermove");
		vi.advanceTimersByTime(200);
		hidden.hidden = true;
		vi.advanceTimersByTime(500);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
	});

	it("ignores touch pointer move and tap focus", () => {
		const button = document.createElement("button");
		document.body.appendChild(button);
		attach(button);

		dispatchPointer(button, "pointermove", "touch");
		vi.advanceTimersByTime(500);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();

		dispatchPointer(button, "pointerdown", "touch");
		dispatchFocus(button);
		dispatchPointer(button, "pointerup", "touch");
		button.dispatchEvent(new MouseEvent("click"));
		vi.advanceTimersByTime(500);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
	});

	it("dismisses on outside pointer down and scroll", () => {
		const wrapper = document.createElement("div");
		const button = document.createElement("button");
		wrapper.appendChild(button);
		document.body.appendChild(wrapper);
		attach(button);

		dispatchPointer(button, "pointermove");
		vi.advanceTimersByTime(400);
		expect(document.querySelector('[role="tooltip"]')).not.toBeNull();
		dispatchPointer(document.body, "pointerdown");
		expect(document.querySelector('[role="tooltip"]')).toBeNull();

		dispatchPointer(button, "pointerleave");
		dispatchPointer(button, "pointermove");
		vi.advanceTimersByTime(400);
		expect(document.querySelector('[role="tooltip"]')).not.toBeNull();
		wrapper.dispatchEvent(new Event("scroll"));
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
	});

	it("removes document and window listeners and pending timers on cleanup", () => {
		const docAdd = vi.spyOn(document, "addEventListener");
		const docRemove = vi.spyOn(document, "removeEventListener");
		const winAdd = vi.spyOn(window, "addEventListener");
		const winRemove = vi.spyOn(window, "removeEventListener");

		const button = document.createElement("button");
		document.body.appendChild(button);
		const cleanup = attach(button);

		dispatchPointer(button, "pointermove");
		vi.advanceTimersByTime(400);
		expect(document.querySelector('[role="tooltip"]')).not.toBeNull();
		cleanup();
		expect(document.querySelector('[role="tooltip"]')).toBeNull();

		const added = [
			...docAdd.mock.calls.map(([type, listener, options]) => ({
				target: document,
				type,
				listener,
				capture:
					typeof options === "boolean" ? options : Boolean(options?.capture),
			})),
			...winAdd.mock.calls.map(([type, listener, options]) => ({
				target: window,
				type,
				listener,
				capture:
					typeof options === "boolean" ? options : Boolean(options?.capture),
			})),
		];
		const removed = [
			...docRemove.mock.calls.map(([type, listener, options]) => ({
				target: document,
				type,
				listener,
				capture:
					typeof options === "boolean" ? options : Boolean(options?.capture),
			})),
			...winRemove.mock.calls.map(([type, listener, options]) => ({
				target: window,
				type,
				listener,
				capture:
					typeof options === "boolean" ? options : Boolean(options?.capture),
			})),
		];

		expect(added.length).toBeGreaterThan(0);
		for (const entry of added) {
			expect(removed).toContainEqual(entry);
		}

		// Pending timers are also cleared when cleanup happens before the delay.
		const pending = document.createElement("button");
		document.body.appendChild(pending);
		const cleanupPending = attach(pending);
		dispatchPointer(pending, "pointermove");
		vi.advanceTimersByTime(200);
		cleanupPending();
		vi.advanceTimersByTime(500);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
	});
});
