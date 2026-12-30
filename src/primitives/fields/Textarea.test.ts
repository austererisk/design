import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import Textarea from "./Textarea.svelte";

describe("Textarea autocomplete", () => {
	it("defaults autocomplete to off in controlled and draft modes", () => {
		const controlled = render(Textarea, {
			props: { name: "notes", value: "", controlled: true }
		});
		const draft = render(Textarea, {
			props: { name: "notes", value: "" }
		});

		expect(controlled.body).toContain('autocomplete="off"');
		expect(draft.body).toContain('autocomplete="off"');
	});

	it("forwards an explicit autocomplete token", () => {
		const { body } = render(Textarea, {
			props: { name: "notes", value: "", autocomplete: "street-address" }
		});

		expect(body).toContain('autocomplete="street-address"');
	});
});
