import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import ToggleGroup from "./ToggleGroup.svelte";

const items = [
	{ value: "light", label: "Light" },
	{ value: "dark", label: "Dark" },
	{ value: "system", label: "System" }
];

describe("ToggleGroup", () => {
	it("renders a bits-ui toggle group with the selected item on", () => {
		const { body } = render(ToggleGroup, {
			props: { items, value: "system" }
		});

		expect(body).toContain('role="group"');
		expect(body).toContain("Light");
		expect(body).toContain("Dark");
		expect(body).toContain("System");
		expect(body).toContain('data-state="on"');
		expect(body).toContain('data-state="off"');
	});

	it("supports multiple selection values", () => {
		const { body } = render(ToggleGroup, {
			props: { items, type: "multiple", value: ["light", "dark"] }
		});

		expect(body).toMatch(/data-state="on"/);
		expect(body.match(/data-state="on"/g)?.length).toBe(2);
	});
});
