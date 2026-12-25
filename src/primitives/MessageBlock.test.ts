import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import MessageBlock from "./MessageBlock.svelte";
import MessageBlockTestComponent from "./MessageBlock.test-component.svelte";

describe("MessageBlock", () => {
	it("renders loading state with default severity", () => {
		const { body } = render(MessageBlock, {
			props: {
				loading: true,
				role: "status",
				message: "Loading…"
			}
		});

		expect(body).toContain('data-severity="default"');
		expect(body).toContain('data-loading="true"');
		expect(body).toContain("Loading…");
	});

	it("renders severity, action, and structured body", () => {
		const { body } = render(MessageBlockTestComponent);

		expect(body).toContain('data-severity="error"');
		expect(body).toContain("Could not open");
		expect(body).toContain("Try again.");
		expect(body).toContain("Retry");
		expect(body).toContain("Team A");
		expect(body).toContain("Team B");
	});
});
