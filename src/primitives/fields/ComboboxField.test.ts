import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import ComboboxField from "./ComboboxField.svelte";

const items = [
	{ value: "au", label: "Australia" },
	{ value: "nz", label: "New Zealand" }
];

describe("ComboboxField autocomplete", () => {
	it("defaults input autocomplete to off", () => {
		const { body } = render(ComboboxField, {
			props: { type: "single", items, value: "au" }
		});

		expect(body).toContain('autocomplete="off"');
	});

	it("forwards an explicit autocomplete token from inputProps", () => {
		const { body } = render(ComboboxField, {
			props: {
				type: "single",
				items,
				value: "au",
				inputProps: { autocomplete: "country" }
			}
		});

		expect(body).toContain('autocomplete="country"');
	});
});
