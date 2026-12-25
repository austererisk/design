import { describe, expect, it } from "vitest";
import { resolveSeoImageUrl } from "./resolveSeoImageUrl.js";

describe("resolveSeoImageUrl", () => {
	it("uses the fallback when the primary image is an empty string", () => {
		expect(resolveSeoImageUrl("https://example.com", "", "/fallback.png")).toBe(
			"https://example.com/fallback.png"
		);
	});
});
