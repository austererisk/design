import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  getSvelteKitAliases,
  toViteAliases,
} from "./getSvelteKitAliases.ts";

describe("toViteAliases", () => {
  it("maps Kit /* keys to directory replacements without a literal *", () => {
    const aliases = toViteAliases({
      "@/helpers/*": "/repo/packages/shared/src/*",
    });
    expect(aliases).toEqual([
      {
        find: expect.any(RegExp),
        replacement: "/repo/packages/shared/src/$1",
      },
    ]);
    expect(aliases[0]?.find.test("@/helpers/buildBreadcrumbs")).toBe(true);
    expect(aliases[0]?.find.test("@/helpers")).toBe(false);
  });

  it("strips a Windows-style trailing \\* left by path.resolve", () => {
    const aliases = toViteAliases({
      "@/helpers/*": "D:\\a\\field-manual\\packages\\shared\\src\\*",
    });
    expect(aliases[0]?.replacement).toBe(
      "D:\\a\\field-manual\\packages\\shared\\src/$1",
    );
    expect(aliases.every((a) => !a.replacement.includes("*"))).toBe(true);
  });
});

describe("getSvelteKitAliases", () => {
  it("resolves repository roots without embedding * in the path", () => {
    const root = path.resolve("/tmp/field-manual-fixture");
    const app = path.join(root, "apps", "field-manual");
    const aliases = getSvelteKitAliases(app, root);
    for (const [key, value] of Object.entries(aliases)) {
      expect(value, key).not.toMatch(/[*]/);
    }
    expect(aliases["@/helpers/*"]).toBe(
      path.resolve(root, "packages/shared/src"),
    );
  });
});
