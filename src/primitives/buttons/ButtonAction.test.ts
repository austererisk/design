import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import ButtonAction from "./ButtonAction.svelte";

describe("ButtonAction", () => {
	it("renders borderless by default", () => {
		const { body } = render(ButtonAction, {
			props: {
				label: "Search",
				svg: '<svg viewBox="0 0 16 16"></svg>'
			}
		});

		expect(body).toContain('data-variant="transparent"');
		expect(body).toContain('aria-label="Search"');
	});

	it("keeps an outlined variant available", () => {
		const { body } = render(ButtonAction, {
			props: {
				label: "Search",
				svg: '<svg viewBox="0 0 16 16"></svg>',
				variant: "default"
			}
		});

		expect(body).toContain('data-variant="default"');
	});
});
