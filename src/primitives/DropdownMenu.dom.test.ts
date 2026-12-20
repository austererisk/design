// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import Harness from "./DropdownMenu.test-harness.svelte";

const target = document.createElement("div");
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

async function flush(): Promise<void> {
	flushSync();
	await Promise.resolve();
	await Promise.resolve();
}

beforeEach(() => {
	HTMLDialogElement.prototype.showModal = function () {
		this.setAttribute("open", "");
	};
	HTMLDialogElement.prototype.close = function () {
		this.removeAttribute("open");
	};
});

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
});

describe("DropdownMenu in Dialog", () => {
	it("portals menu content into the dialog top layer", async () => {
		mounted = mount(Harness, { target }) as Record<string, unknown>;
		flushSync();
		await flush();

		const dialog = target.querySelector("dialog");
		expect(dialog?.hasAttribute("open")).toBe(true);

		const item = [...document.querySelectorAll('[data-dropdown-menu-item]')].find(
			(element) => element.textContent?.includes("Edit")
		);
		expect(item).toBeDefined();
		expect(dialog?.contains(item!)).toBe(true);
	});
});
