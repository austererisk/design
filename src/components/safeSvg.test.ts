import { describe, expect, it } from "vitest";
import { sanitizeSvgMarkup } from "./safeSvg.js";

describe("sanitizeSvgMarkup", () => {
	it("keeps safe SVG icon markup", () => {
		const result = sanitizeSvgMarkup(
			'<svg viewBox="0 0 24 24" fill="none"><path d="M1 1h22v22H1z" stroke="currentColor" /></svg>'
		);
		expect(result).toContain("<svg");
		expect(result).toContain('viewBox="0 0 24 24"');
		expect(result).toContain("<path");
		expect(result).toContain('stroke="currentColor"');
	});

	it("rejects script elements and event handlers", () => {
		expect(sanitizeSvgMarkup('<svg><script>alert(1)</script></svg>')).toBeUndefined();
		expect(sanitizeSvgMarkup('<svg onload="alert(1)"><path /></svg>')).toBeUndefined();
	});

	it("returns undefined for non-SVG text", () => {
		expect(sanitizeSvgMarkup("plain text")).toBeUndefined();
	});
});
