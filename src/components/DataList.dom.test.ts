// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import DataList from "./DataList.svelte";

const target = document.createElement("div");
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
});

describe("DataList interactions", () => {
	it("invokes item clicks and marks clickable items", () => {
		const onclick = vi.fn();
		mounted = mount(DataList, {
			target,
			props: {
				items: [
					{
						id: "record-a",
						onclick,
						properties: [{ label: "Name", value: "Alpha" }]
					}
				]
			}
		}) as Record<string, unknown>;
		flushSync();

		const item = target.querySelector(".data-list-item") as HTMLElement;
		expect(item.hasAttribute("data-clickable")).toBe(true);
		item.click();
		expect(onclick).toHaveBeenCalledTimes(1);
	});
});
