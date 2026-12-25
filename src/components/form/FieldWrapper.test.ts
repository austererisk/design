import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import FieldWrapperHarness from "./FieldWrapper.test-harness.svelte";

describe("FieldWrapper", () => {
	it("wires label, error and description to the wrapped control once", () => {
		const { body } = render(FieldWrapperHarness);

		expect(body).toContain('for="email-field"');
		expect(body).toContain('id="email-field"');
		expect(body).toContain('aria-invalid="true"');
		expect(body).toMatch(/aria-describedby="[^"]*description[^"]*error/);
		expect((body.match(/Enter a valid email\./g) ?? []).length).toBe(1);
		expect(body).not.toMatch(/<div[^>]*aria-invalid=/);
	});
});
