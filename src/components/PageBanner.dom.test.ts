// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it } from "vitest";
import PageBanner from "./PageBanner.svelte";

const target = document.createElement("div");
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
});

describe("PageBanner", () => {
	it("renders the default and large gutters", () => {
		mounted = mount(PageBanner, {
			target,
			props: { message: "Refresh failed", severity: "error", role: "alert" }
		}) as Record<string, unknown>;
		flushSync();
		expect(target.querySelector(".page-banner")?.getAttribute("data-gutter")).toBe("md");

		unmount(mounted);
		mounted = mount(PageBanner, {
			target,
			props: { message: "Refresh failed", severity: "error", role: "alert", gutter: "lg" }
		}) as Record<string, unknown>;
		flushSync();
		expect(target.querySelector(".page-banner")?.getAttribute("data-gutter")).toBe("lg");
	});
});
