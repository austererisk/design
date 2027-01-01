import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import RichTextEditor from "./RichTextEditor.svelte";
import type { RichTextContent } from "../../lib/rich-text.ts";

const content: RichTextContent = {
	type: "doc",
	content: [
		{
			type: "paragraph",
			content: [{ type: "text", text: "Hello" }]
		}
	]
};

describe("RichTextEditor", () => {
	it("renders the prose editor wrapper and busy state", () => {
		const { body } = render(RichTextEditor, {
			props: { content, busy: true }
		});

		expect(body).toContain("rich-text-editor prose");
		expect(body).toContain('aria-busy="true"');
		expect(body).toContain("inert");
	});

	it("renders read-only editors without busy state", () => {
		const { body } = render(RichTextEditor, {
			props: { content, editable: false }
		});

		expect(body).toContain("rich-text-editor prose");
		expect(body).toContain('aria-busy="false"');
		expect(body).not.toContain("inert");
	});

	it("renders the shared formatting toolbar for editable editors", () => {
		const { body } = render(RichTextEditor, { props: { content } });

		expect(body).toContain('role="toolbar"');
		expect(body).toContain('aria-label="Text formatting"');
		expect(body).toContain('aria-label="Bullet list"');
		expect(body).toContain('aria-label="Numbered list"');
		expect(body).toContain('aria-label="Link"');
	});

	it("omits the toolbar from read-only editors", () => {
		const { body } = render(RichTextEditor, { props: { content, editable: false } });

		expect(body).not.toContain('role="toolbar"');
	});
});
