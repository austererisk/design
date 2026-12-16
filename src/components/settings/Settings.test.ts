import { describe, expect, it } from "vitest";
import { createRawSnippet } from "svelte";
import { render } from "svelte/server";
import SettingsNav from "./SettingsNav.svelte";
import SettingsPage from "./SettingsPage.svelte";

describe("SettingsPage", () => {
	it("wraps page content in the settings page layout", () => {
		const children = createRawSnippet(() => ({ render: () => "<p>Settings content</p>" }));
		const { body } = render(SettingsPage, { props: { children } });

		expect(body).toContain("settings-page");
		expect(body).toContain("<p>Settings content</p>");
	});
});

describe("SettingsNav", () => {
	it("renders links and marks the active section", () => {
		const { body } = render(SettingsNav, {
			props: {
				items: [
					{ label: "General", href: "/settings/general" },
					{ label: "Members", href: "/settings/members" }
				],
				activePath: "/settings/general"
			}
		});

		expect(body).toContain("settings-panel");
		expect(body).toContain("settings-nav");
		expect(body).toContain('aria-label="Settings sections"');
		expect(body).toContain('href="/settings/general"');
		expect(body).toContain('aria-current="page"');
		expect(body).toContain("Members");
	});
});
