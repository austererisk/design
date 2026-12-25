import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { tooltip } from "./tooltip.svelte.js";

function dispatchFocus(element: Element, relatedTarget: EventTarget | null = null) {
	element.dispatchEvent(new FocusEvent("focus", { relatedTarget }));
}

describe("tooltip", () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
		document.body.replaceChildren();
	});

	it("opens on keyboard focus outside a dialog and links aria-describedby", () => {
		const button = document.createElement("button");
		document.body.appendChild(button);
		const cleanup = tooltip("Close")(button);

		dispatchFocus(button);
		vi.advanceTimersByTime(400);
		expect(document.querySelector('[role="tooltip"]')).not.toBeNull();
		expect(button.getAttribute("aria-describedby")).toMatch(/^tooltip-/);

		button.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
		expect(button.hasAttribute("aria-describedby")).toBe(false);
		cleanup?.();
	});

	it("does not open on initial focus inside a newly opened dialog", () => {
		const dialog = document.createElement("dialog");
		dialog.setAttribute("open", "");
		const button = document.createElement("button");
		dialog.appendChild(button);
		document.body.appendChild(dialog);
		const cleanup = tooltip("Close")(button);

		dispatchFocus(button);
		vi.advanceTimersByTime(400);
		expect(dialog.querySelector('[role="tooltip"]')).toBeNull();

		dispatchFocus(button, button);
		vi.advanceTimersByTime(400);
		expect(dialog.querySelector('[role="tooltip"]')).not.toBeNull();
		cleanup?.();
	});

	it("opens on hover after the delay and mounts inside an open dialog", () => {
		const dialog = document.createElement("dialog");
		dialog.setAttribute("open", "");
		const button = document.createElement("button");
		dialog.appendChild(button);
		document.body.appendChild(dialog);
		const cleanup = tooltip("Close")(button);

		button.dispatchEvent(new MouseEvent("mouseenter"));
		vi.advanceTimersByTime(400);
		expect(dialog.querySelector('[role="tooltip"]')).not.toBeNull();
		cleanup?.();
	});

	it("stays visible while the pointer moves onto the tooltip", () => {
		const button = document.createElement("button");
		document.body.appendChild(button);
		const cleanup = tooltip("Close")(button);

		button.dispatchEvent(new MouseEvent("mouseenter"));
		vi.advanceTimersByTime(400);
		const tip = document.querySelector<HTMLElement>('[role="tooltip"]')!;
		button.dispatchEvent(new MouseEvent("mouseleave"));
		tip.dispatchEvent(new MouseEvent("mouseenter"));
		vi.advanceTimersByTime(120);
		expect(document.querySelector('[role="tooltip"]')).not.toBeNull();

		tip.dispatchEvent(new MouseEvent("mouseleave"));
		vi.advanceTimersByTime(120);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
		cleanup?.();
	});

	it("dismisses on blur and click", () => {
		const button = document.createElement("button");
		document.body.appendChild(button);
		const cleanup = tooltip("Close")(button);

		dispatchFocus(button);
		vi.advanceTimersByTime(400);
		button.dispatchEvent(new FocusEvent("blur"));
		vi.advanceTimersByTime(120);
		expect(document.querySelector('[role="tooltip"]')).toBeNull();

		button.dispatchEvent(new MouseEvent("mouseenter"));
		vi.advanceTimersByTime(400);
		button.dispatchEvent(new MouseEvent("click"));
		expect(document.querySelector('[role="tooltip"]')).toBeNull();
		cleanup?.();
	});
});
