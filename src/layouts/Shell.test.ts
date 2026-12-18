import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import Shell from "./Shell.svelte";

describe("layout skeletons", () => {
	it("renders every Shell region with no snippets", () => {
		const { body } = render(Shell, { props: {} });

		for (const region of [
			"header",
			"banner",
			"breadcrumbs",
			"sidebar",
			"secondary",
			"main",
			"toc",
			"footer",
			"mobileNav",
			"overlays",
		]) {
			expect(body).toContain(`data-region="${region}"`);
		}
	});
});
