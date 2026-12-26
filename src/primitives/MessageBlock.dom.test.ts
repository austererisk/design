// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import MessageBlock from "./MessageBlock.svelte";

const target = document.createElement("div");
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
	vi.restoreAllMocks();
});

function stubClipboard(writeText: (text: string) => Promise<void>): void {
	Object.defineProperty(navigator, "clipboard", {
		configurable: true,
		value: { writeText }
	});
}

async function flushAsync(): Promise<void> {
	flushSync();
	await Promise.resolve();
	await Promise.resolve();
	flushSync();
}

describe("MessageBlock details copy", () => {
	it("copies the details value and shows copied feedback", async () => {
		const writeText = vi.fn<(text: string) => Promise<void>>().mockResolvedValue(undefined);
		stubClipboard(writeText);
		mounted = mount(MessageBlock, {
			target,
			props: { message: "Failed", details: "team-url\nrequest failed" }
		}) as Record<string, unknown>;
		flushSync();

		const details = target.querySelector("details") as HTMLDetailsElement;
		expect(details.open).toBe(false);
		const button = details.querySelector("button") as HTMLButtonElement;
		expect(button.textContent).toContain("Copy");

		button.click();
		await flushAsync();

		expect(writeText).toHaveBeenCalledWith("team-url\nrequest failed");
		expect(details.querySelector("button")?.textContent).toContain("Copied");
	});

	it("shows a visible error when copying fails", async () => {
		stubClipboard(vi.fn().mockRejectedValue(new Error("denied")));
		mounted = mount(MessageBlock, {
			target,
			props: { message: "Failed", details: "diagnostic text" }
		}) as Record<string, unknown>;
		flushSync();

		(target.querySelector("details button") as HTMLButtonElement).click();
		await flushAsync();

		expect(target.querySelector('[role="alert"]')?.textContent).toContain("Could not copy");
	});
});
