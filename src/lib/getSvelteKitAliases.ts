import path from "node:path";
import { escapeRegExp } from "es-toolkit";

/** Strip a trailing Kit-style `/*` or Windows `\*` from an alias target. */
function aliasTargetDir(value: string): string {
  if (value.endsWith("/*") || value.endsWith("\\*")) {
    return value.slice(0, -2);
  }
  return value;
}

/** Kit `config.alias` shape (`/*` suffix) → Vite `resolve.alias` (exact vs prefix). */
export function toViteAliases(
  aliases: Record<string, string>,
): Array<{ find: RegExp; replacement: string }> {
  return Object.entries(aliases).map(([key, value]) => {
    if (key.endsWith("/*")) {
      const prefix = key.slice(0, -2);
      const dir = aliasTargetDir(value);
      return {
        find: new RegExp(`^${escapeRegExp(prefix)}/(.+)$`),
        replacement: `${dir}/$1`,
      };
    }
    return {
      find: new RegExp(`^${escapeRegExp(key)}$`),
      replacement: value,
    };
  });
}

/**
 * Repository `@/` aliases in Kit's `/*` shape. Pass through `toViteAliases` on
 * Vite `resolve.alias`. Do not pass to `sveltekit({ alias })` (deprecated).
 * App `src/lib` is `#lib` via each app `package.json` `imports` — do not add
 * a `$lib` alias here. Mirror these keys in the app `tsconfig.json` `paths`.
 *
 * Values are real directories (no trailing `*`). `path.resolve(..., "foo/*")`
 * on Windows becomes `...\foo\*` and leaves a literal `*` in the filesystem
 * path (os error 123 / UNLOADABLE_DEPENDENCY under Rolldown).
 *
 * @param basePath - The base path (typically the app directory)
 * @param projectRoot - Repository root; defaults to two levels above `basePath`
 */
export function getSvelteKitAliases(
  basePath: string,
  projectRoot: string = path.resolve(basePath, "../.."),
): Record<string, string> {
  return {
    "@/config": path.resolve(basePath, "./src/config.ts"),
    "@/helpers/*": path.resolve(projectRoot, "packages/shared/src"),
  };
}
