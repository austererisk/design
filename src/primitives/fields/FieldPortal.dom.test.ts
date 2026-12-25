// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import FieldPortalHarness from "./FieldPortal.test-harness.svelte";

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

describe("form field portals in Dialog", () => {
	it("portals select and combobox content into the dialog top layer", async () => {
		mounted = mount(FieldPortalHarness, { target }) as Record<string, unknown>;
		flushSync();
		await flush();

		const dialog = target.querySelector("dialog")!;
		expect(dialog.querySelector("[data-select-item]")).not.toBeNull();
		expect(dialog.querySelector("[data-combobox-item]")).not.toBeNull();
	});
});
