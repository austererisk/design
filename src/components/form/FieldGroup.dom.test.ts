// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it } from "vitest";
import FieldGroupTestHarness from "./FieldGroup.test-harness.svelte";

const target = document.createElement("div");
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
});

describe("FieldGroup", () => {
	it("renders a plain fieldset with a legend and span class", () => {
		mounted = mount(FieldGroupTestHarness, { target, props: { variant: "plain" } });
		flushSync();
		const fieldset = target.querySelector("fieldset");
		expect(fieldset?.classList.contains("field-group")).toBe(true);
		expect(fieldset?.classList.contains("child-span-6")).toBe(true);
		expect(fieldset?.getAttribute("data-gap")).toBe("sm");
		expect(fieldset?.querySelector("legend")?.textContent).toContain("Details");
		expect(fieldset?.textContent).toContain("Content");
	});

	it("renders the card variant and custom gap", () => {
		mounted = mount(FieldGroupTestHarness, {
			target,
			props: { variant: "card", gap: "md" }
		});
		flushSync();
		const fieldset = target.querySelector("fieldset");
		expect(fieldset?.classList.contains("field-group-card")).toBe(true);
		expect(fieldset?.getAttribute("data-gap")).toBe("md");
	});
});
