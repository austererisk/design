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

	it("renders severity, action, structured body, and collapsed details", () => {
		const { body } = render(MessageBlockTestComponent);

		expect(body).toContain('data-severity="error"');
		expect(body).toContain("Could not open");
		expect(body).toContain("Try again.");
		expect(body).toContain("Retry");
		expect(body).toContain("Team A");
		expect(body).toContain("Team B");
		expect(body).toContain("message-footer");
		expect(body).toContain('<details class="message-details');
		expect(body).toContain("Details");
		expect(body).toContain("team-url\nrequest failed");
		expect(body.indexOf("message-details")).toBeLessThan(body.indexOf("action-row"));
		expect(body.match(/data-variant="text"/g)).toHaveLength(2);
		expect(body).not.toContain('data-variant="primary"');
		expect(body).not.toContain('data-severity="success"');
	});
});
