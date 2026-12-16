import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import ConfirmDialog from "./ConfirmDialog.svelte";

describe("ConfirmDialog", () => {
	it("renders error state and busy confirm label", () => {
		const { body } = render(ConfirmDialog, {
			props: {
				title: "Delete item",
				description: "This cannot be undone.",
				confirmLabel: "Delete",
				busyLabel: "Deleting…",
				busy: true,
				error: "Could not delete",
				onConfirm: () => undefined
			}
		});

		expect(body).toContain("Delete item");
		expect(body).toContain("This cannot be undone.");
		expect(body).toContain('role="alert"');
		expect(body).toContain("Could not delete");
		expect(body).toContain("Cancel");
		expect(body).toContain("Deleting…");
		expect(body).toContain('aria-busy="true"');
	});

	it("renders the idle confirm label", () => {
		const { body } = render(ConfirmDialog, {
			props: {
				title: "Delete item",
				description: "This cannot be undone.",
				confirmLabel: "Delete",
				onConfirm: () => undefined
			}
		});

		expect(body).toContain("Delete");
		expect(body).not.toContain('role="alert"');
		expect(body).not.toContain('aria-busy="true"');
	});
});
