import { describe, expect, it } from "vitest";
import { joinIds } from "./fieldContext.js";

describe("joinIds", () => {
	it("joins defined ids in order", () => {
		expect(joinIds("description", undefined, "error")).toBe("description error");
	});

	it("deduplicates ids across arguments and token lists", () => {
		expect(joinIds("error", "error", "description error")).toBe("error description");
	});

	it("returns undefined when no ids are defined", () => {
		expect(joinIds(undefined, null, "")).toBeUndefined();
	});
});
