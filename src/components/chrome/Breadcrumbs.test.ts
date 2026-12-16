import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import IconHome from "@tabler/icons-svelte-runes/icons/home-2";
import Breadcrumbs from "./Breadcrumbs.svelte";

describe("Breadcrumbs", () => {
	it("renders ancestor links, icon crumbs and the current page", () => {
		const { body } = render(Breadcrumbs, {
			props: {
				items: [
					{ label: "Home", url: "/", icon: IconHome },
					{ label: "Settings", url: "/settings" },
					{ label: "General" }
				]
			}
		});

		expect(body).toContain('href="/"');
		expect(body).toContain('aria-label="Home"');
		expect(body).toContain('href="/settings"');
		expect(body).toContain("Settings");
		expect(body).toContain('aria-current="page"');
		expect(body).toContain("General");
	});
});
