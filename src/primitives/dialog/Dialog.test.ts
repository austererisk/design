import { describe, expect, it } from "vitest";
import { createRawSnippet } from "svelte";
import { render } from "svelte/server";
import IconGridDots from "@tabler/icons-svelte-runes/icons/grid-dots";
import Dialog from "./Dialog.svelte";

describe("Dialog", () => {
	it("wraps native dialog semantics and applies the passed class", () => {
		const children = createRawSnippet(() => ({ render: () => "<p>Body</p>" }));
		const { body } = render(Dialog, {
			props: {
				title: "Test dialog",
				description: "Dialog description",
				class: "record-dialog",
				children
			}
		});

		expect(body).toMatch(/class="dialog record-dialog(?:\s|")/);
		expect(body).toContain('aria-labelledby="');
		expect(body).toContain('aria-describedby="');
		expect(body).not.toContain("aria-modal");
		expect(body).toContain("dialog-title");
		expect(body).toContain("Test dialog");
		expect(body).toContain("Dialog description");
		expect(body).toContain("<p>Body</p>");
	});

	it("renders optional header actions beside the title", () => {
		const children = createRawSnippet(() => ({ render: () => "<p>Body</p>" }));
		const headerActions = createRawSnippet(() => ({
			render: () => '<button type="button">Action</button>'
		}));
		const { body } = render(Dialog, {
			props: {
				title: "Test dialog",
				headerActions,
				children
			}
		});

		expect(body).toContain("dialog-header");
		expect(body).toContain("dialog-header-actions");
		expect(body).toContain('<button type="button">Action</button>');
	});

	it("supports an explicit id and title icon", () => {
		const children = createRawSnippet(() => ({ render: () => "<p>Body</p>" }));
		const { body } = render(Dialog, {
			props: {
				id: "secondary-modal",
				title: "Map Actions",
				titleIcon: IconGridDots,
				children
			}
		});

		expect(body).toContain('id="secondary-modal"');
		expect(body).toContain("dialog-title-icon");
		expect(body).toContain("tabler-icon-grid-dots");
		expect(body).toContain("Map Actions");
		expect(body).toContain('aria-labelledby="');
	});
});
