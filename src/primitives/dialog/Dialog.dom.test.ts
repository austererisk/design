// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import DialogHarness from "./Dialog.test-harness.svelte";

const target = document.createElement("div");
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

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

describe("Dialog interactions", () => {
	it("focuses the first body field before header actions", () => {
		mounted = mount(DialogHarness, { target }) as Record<string, unknown>;
		flushSync();

		expect(document.activeElement?.getAttribute("aria-label")).toBe(
			"First field"
		);
	});
});
