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

	it("forwards toggle state with aria-pressed", () => {
		const { body } = render(ButtonAction, {
			props: {
				label: "Bullet list",
				svg: '<svg viewBox="0 0 16 16"></svg>',
				"aria-pressed": true
			}
		});

		expect(body).toContain('aria-pressed="true"');
	});

	it("forwards aria-disabled while keeping the control focusable", () => {
		const { body } = render(ButtonAction, {
			props: {
				label: "Bullet list",
				svg: '<svg viewBox="0 0 16 16"></svg>',
				"aria-disabled": true
			}
		});

		expect(body).toContain('aria-disabled="true"');
		expect(body).not.toContain(" disabled");
	});
});
