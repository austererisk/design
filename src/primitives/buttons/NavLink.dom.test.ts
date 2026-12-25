// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import NavLink from "./NavLink.svelte";

const target = document.createElement("div");
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
});

describe("NavLink", () => {
	it("renders href-less actions as keyboard-operable buttons", () => {
		const onclick = vi.fn();
		mounted = mount(NavLink, {
			target,
			props: { label: "Action", onclick }
		}) as Record<string, unknown>;
		flushSync();

		const button = target.querySelector("button");
		expect(button).not.toBeNull();
		expect(target.querySelector("a")).toBeNull();
		button?.click();
		expect(onclick).toHaveBeenCalledOnce();
	});

	it("keeps destinations as links", () => {
		mounted = mount(NavLink, {
			target,
			props: { label: "Home", href: "/" }
		}) as Record<string, unknown>;
		flushSync();

		expect(target.querySelector("a")?.getAttribute("href")).toBe("/");
	});
});
