// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it } from "vitest";
import DividedListHarness from "./DividedList.test-harness.svelte";

const target = document.createElement("div");
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
});

describe("DividedList and ListRow", () => {
	it("renders divided rows with trailing actions", () => {
		mounted = mount(DividedListHarness, { target, props: { variant: "divided" } });
		flushSync();
		const list = target.querySelector(".divided-list");
		expect(list?.tagName).toBe("UL");
		expect(list?.getAttribute("data-variant")).toBe("divided");
		expect(target.querySelectorAll(".list-row")).toHaveLength(2);
		expect(target.querySelectorAll(".list-row-actions")).toHaveLength(2);
	});

	it("renders bordered rows", () => {
		mounted = mount(DividedListHarness, { target, props: { variant: "bordered" } });
		flushSync();
		expect(target.querySelector(".divided-list")?.getAttribute("data-variant")).toBe("bordered");
		expect(target.querySelector(".list-row")?.textContent).toContain("First");
	});
});
