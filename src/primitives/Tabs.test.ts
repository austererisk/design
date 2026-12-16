import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import Tabs from "./Tabs.svelte";

const items = [
	{ value: "signin", label: "Add device" },
	{ value: "signup", label: "New account" }
];

describe("Tabs", () => {
	it("renders accessible tablist, triggers and panels for the selected value", () => {
		const { body } = render(Tabs, {
			props: { items, value: "signup", label: "Account access" }
		});

		expect(body).toContain('role="tablist"');
		expect(body).toContain('aria-label="Account access"');
		expect(body).toContain('role="tab"');
		expect(body).toContain("Add device");
		expect(body).toContain("New account");
		expect(body).toContain('aria-selected="true"');
		expect(body).toContain('aria-selected="false"');
		expect(body).toContain('role="tabpanel"');
	});
});
