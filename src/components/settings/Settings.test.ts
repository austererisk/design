import { describe, expect, it } from "vitest";
import { createRawSnippet } from "svelte";
import { render } from "svelte/server";
import SettingsNav from "./SettingsNav.svelte";
import SettingsPage from "./SettingsPage.svelte";
import SettingsSection from "./SettingsSection.svelte";

describe("SettingsPage", () => {
	it("wraps page content in the settings page layout", () => {
		const children = createRawSnippet(() => ({ render: () => "<p>Settings content</p>" }));
		const { body } = render(SettingsPage, { props: { children } });

		expect(body).toContain("settings-page");
		expect(body).toContain("<p>Settings content</p>");
	});
});

describe("SettingsSection", () => {
	it("renders the title, description, action and content", () => {
		const action = createRawSnippet(() => ({ render: () => "<button>Edit</button>" }));
		const children = createRawSnippet(() => ({ render: () => "<p>Section content</p>" }));
		const { body } = render(SettingsSection, {
			props: {
				title: "General",
				description: "Team details.",
				action,
				children
			}
		});

		expect(body).toContain("settings-section");
		expect(body).toContain("General");
		expect(body).toContain("Team details.");
		expect(body).toContain("<button>Edit</button>");
		expect(body).toContain("<p>Section content</p>");
	});

	it("renders action-only sections without content", () => {
		const action = createRawSnippet(() => ({ render: () => "<button>Sign out</button>" }));
		const { body } = render(SettingsSection, {
			props: { title: "Sign out", action }
		});

		expect(body).toContain("Sign out");
		expect(body).toContain("<button>Sign out</button>");
		expect(body).not.toContain("settings-section-content");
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

	it("renders a nested variant without outer padding", () => {
		const { body } = render(SettingsNav, {
			props: {
				items: [{ label: "General", href: "/settings/general" }],
				activePath: "/settings/general",
				nested: true
			}
		});

		expect(body).toContain("settings-panel-nested");
	});
});
