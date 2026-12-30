import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import TextField from "./TextField.svelte";

describe("TextField autocomplete", () => {
	it("defaults autocomplete to off in controlled and draft modes", () => {
		const controlled = render(TextField, {
			props: { name: "email", value: "", controlled: true }
		});
		const draft = render(TextField, {
			props: { name: "email", value: "" }
		});

		expect(controlled.body).toContain('autocomplete="off"');
		expect(draft.body).toContain('autocomplete="off"');
	});

	it("forwards an explicit autocomplete token", () => {
		const { body } = render(TextField, {
			props: { name: "email", value: "", autocomplete: "email" }
		});

		expect(body).toContain('autocomplete="email"');
	});
});
