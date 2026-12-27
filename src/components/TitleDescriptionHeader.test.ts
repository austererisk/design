import { describe, expect, it } from "vitest";
import { createRawSnippet } from "svelte";
import { render } from "svelte/server";
import TitleDescriptionHeader from "./TitleDescriptionHeader.svelte";

describe("TitleDescriptionHeader", () => {
	it("renders wrapped title, description and action inside one layout", () => {
		const action = createRawSnippet(() => ({ render: () => "<button>Edit</button>" }));
		const { body } = render(TitleDescriptionHeader, {
			props: {
				title: "A long announcement title",
				description: "Announcement details.",
				action
			}
		});

		expect(body).toContain("title-description-layout");
		expect(body).toContain("title-wrap");
		expect(body).toContain("A long announcement title");
		expect(body).toContain("Announcement details.");
		expect(body).toContain("<button>Edit</button>");
	});

	it("supports a dialog heading level and heading attributes", () => {
		const { body } = render(TitleDescriptionHeader, {
			props: {
				title: "Edit announcement",
				level: 1,
				titleProps: { id: "dialog-title" }
			}
		});

		expect(body).toContain('<h1 class="title h-stack-sm title-wrap');
		expect(body).toContain('id="dialog-title"');
		expect(body).not.toContain("<h2");
	});
});
