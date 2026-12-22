import { describe, expect, it } from "vitest";
import { createRawSnippet } from "svelte";
import { render } from "svelte/server";
import Toast from "./Toast.svelte";

async function rootCss(): Promise<string> {
	const moduleName = "node:fs";
	const { readFileSync } = (await import(/* @vite-ignore */ moduleName)) as {
		readFileSync(path: URL, encoding: string): string;
	};
	return readFileSync(new URL("../styles/root.css", import.meta.url), "utf8");
}

function zIndexToken(css: string, name: string): number {
	const match = css.match(new RegExp(`--z-index-${name}:\\s*(\\d+);`));
	if (!match) throw new Error(`Missing --z-index-${name}: ${css.slice(0, 80)}`);
	return Number(match[1]);
}

describe("Toast", () => {
	it("renders feedback with the shared feedback layer above BlankPage", async () => {
		const children = createRawSnippet(() => ({ render: () => "<span>Saved</span>" }));
		const { body } = render(Toast, { props: { children } });

		expect(body).toMatch(/class="toast(?:\s|")/);
		expect(body).toContain('data-placement="top-end"');
		expect(body).toContain('data-severity="default"');
		expect(body).toContain("Saved");

		const css = await rootCss();
		const progress = zIndexToken(css, "progress");
		const feedback = zIndexToken(css, "feedback");
		const modalOverlay = zIndexToken(css, "modal-overlay");
		const modal = zIndexToken(css, "modal");
		const dropdown = zIndexToken(css, "dropdown");
		const shell = zIndexToken(css, "shell");
		const alert = zIndexToken(css, "alert");
		const tooltip = zIndexToken(css, "tooltip");

		expect(progress).toBeLessThan(feedback);
		expect(feedback).toBeLessThan(modalOverlay);
		expect(modalOverlay).toBeLessThan(modal);
		expect(modal).toBeLessThan(dropdown);
		expect(dropdown).toBeLessThan(shell);
		expect(shell).toBeLessThan(alert);
		expect(alert).toBeLessThan(tooltip);
	});

	it("renders the shared severity tone", () => {
		const children = createRawSnippet(() => ({ render: () => "<span>Failed</span>" }));
		const { body } = render(Toast, { props: { children, severity: "error" } });

		expect(body).toContain('data-severity="error"');
	});
});
