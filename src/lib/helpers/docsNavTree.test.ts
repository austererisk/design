import { describe, expect, it } from "vitest";
import { buildDocsNavTree } from "./docsNavTree";

describe("buildDocsNavTree", () => {
	it("adds Home and maps nested sidebar links", () => {
		expect(
			buildDocsNavTree([
				{
					href: "/lesson",
					label: "Lesson",
					children: [{ href: "/lesson/topic", label: "Topic", newTab: true }],
				},
			]),
		).toEqual({
			id: "__docs_root__",
			label: "",
			children: [
				{ id: "__docs_home__", label: "Home", href: "/" },
				{
					id: "/lesson",
					label: "Lesson",
					href: "/lesson",
					children: [
						{
							id: "/lesson/topic",
							label: "Topic",
							href: "/lesson/topic",
							newTab: true,
						},
					],
				},
			],
		});
	});
});
