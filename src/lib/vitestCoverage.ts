import type { CoverageOptions } from "vitest/node";

/**
 * Shared coverage gate for the LMS app.
 *
 * App `src/lib` is the covered surface; tests, Svelte-state modules and
 * server-only loaders are excluded.
 */
export const sharedCoverage = {
  provider: "v8",
  include: ["src/lib/**/*.ts"],
  exclude: [
    "src/lib/**/*.test.ts",
    "src/lib/**/*.svelte.ts",
    "src/lib/**/*.server.ts",
  ],
  reporter: ["text", "text-summary"],
  thresholds: {
    statements: 100,
    branches: 100,
    functions: 100,
    lines: 100,
  },
} satisfies CoverageOptions;
