// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import DataList from "./DataList.svelte";
import DataListTestComponent from "./DataList.test-component.svelte";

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

	it("renders href items as links and action items with a trailing action", () => {
		mounted = mount(DataList, {
			target,
			props: {
				items: [
					{
						id: "linked",
						href: "/collections/tasks",
						active: true,
						properties: [{ value: "Tasks" }]
					},
					{
						id: "action",
						properties: [{ value: "Projects" }],
						action: { component: DataListTestComponent }
					}
				]
			}
		}) as Record<string, unknown>;
		flushSync();

		const link = target.querySelector(".data-list-item-link") as HTMLAnchorElement;
		expect(link.getAttribute("href")).toBe("/collections/tasks");
		expect(link.getAttribute("aria-current")).toBe("page");
		expect(link.closest(".data-list-item")?.getAttribute("data-active")).toBe("true");

		const actionItem = [...target.querySelectorAll(".data-list-item")][1];
		const item = actionItem!;
		expect(item.querySelector(".data-list-action")).not.toBeNull();
		expect(item.getAttribute("role")).toBeNull();
	});

	it("supports keyboard activation for clickable rows without nested interactions", () => {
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
		expect(item.getAttribute("role")).toBe("button");
		expect(item.getAttribute("tabindex")).toBe("0");

		item.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
		expect(onclick).toHaveBeenCalledTimes(1);

		item.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
		item.dispatchEvent(new KeyboardEvent("keyup", { key: " ", bubbles: true }));
		expect(onclick).toHaveBeenCalledTimes(2);
	});
});
