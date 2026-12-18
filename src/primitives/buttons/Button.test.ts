import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import Button from "./Button.svelte";

describe("Button", () => {
	it("renders a text label by default", () => {
		const { body } = render(Button, { props: { label: "Save" } });

		expect(body).toContain("Save");
		expect(body).not.toContain("aria-label=");
	});

	it("renders an icon-only button with an accessible label", () => {
		const { body } = render(Button, {
			props: {
				label: "Zoom in",
				svg: '<svg viewBox="0 0 16 16"></svg>',
				iconOnly: true,
				variant: "transparent"
			}
		});

		expect(body).toContain('aria-label="Zoom in"');
		expect(body).toContain('data-icon-only="true"');
		expect(body).not.toContain(">Zoom in</button>");
		expect(body).toContain("<svg");
	});

	it("renders an icon-only link with an accessible label", () => {
		const { body } = render(Button, {
			props: {
				label: "Download file",
				svg: '<svg viewBox="0 0 16 16"></svg>',
				iconOnly: true,
				href: "/file.txt"
			}
		});

		expect(body).toContain('aria-label="Download file"');
		expect(body).toContain('data-icon-only="true"');
		expect(body).toContain('href="/file.txt"');
	});
});
