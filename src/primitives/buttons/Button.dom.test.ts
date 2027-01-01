// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import Button from "./Button.svelte";
import ButtonAction from "./ButtonAction.svelte";

const target = document.createElement("div");
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
});

describe("href button callbacks", () => {
	it("fires onclick for Button links", () => {
		const onclick = vi.fn();
		mounted = mount(Button, {
			target,
			props: { label: "Open", href: "/open", onclick }
		}) as Record<string, unknown>;
		flushSync();

		const link = target.querySelector("a")!;
		link.addEventListener("click", (event) => event.preventDefault(), { once: true });
		link.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
		expect(onclick).toHaveBeenCalledOnce();
	});

	it("fires onclick for ButtonAction links", () => {
		const onclick = vi.fn();
		mounted = mount(ButtonAction, {
			target,
			props: { label: "Open", href: "/open", onclick }
		}) as Record<string, unknown>;
		flushSync();

		const link = target.querySelector("a")!;
		link.addEventListener("click", (event) => event.preventDefault(), { once: true });
		link.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
		expect(onclick).toHaveBeenCalledOnce();
	});

	it("ignores clicks for ButtonAction controls with aria-disabled", () => {
		const onclick = vi.fn();
		mounted = mount(ButtonAction, {
			target,
			props: { label: "Open", onclick, "aria-disabled": true }
		}) as Record<string, unknown>;
		flushSync();

		const control = target.querySelector("button")!;
		control.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
		expect(onclick).not.toHaveBeenCalled();
	});
});
