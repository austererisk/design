import type { SeoSchemaType } from "./buildSeoSchema";

const ELLIPSIS = "…";
const MIN_WORD_BOUNDARY_RATIO = 0.6;

/**
 * Clamp a meta description to a SERP-safe length, trimming at a word boundary.
 * Whitespace is collapsed so generated copy does not ship newlines in `content`.
 */
export function clampMetaDescription(
  text: string | undefined,
  max = 160,
): string {
  const normalized = (text ?? "").replace(/\s+/g, " ").trim();
  const characters = Array.from(normalized);
  if (characters.length <= max) return normalized;

  const cut = characters
    .slice(0, Math.max(1, max - ELLIPSIS.length))
    .join("");
  const boundary = cut.lastIndexOf(" ");
  const clipped = (
    boundary >= Math.floor(max * MIN_WORD_BOUNDARY_RATIO)
      ? cut.slice(0, boundary)
      : cut
  ).trimEnd();

  return `${clipped}${ELLIPSIS}`;
}

/** Open Graph object type for a page kind. Defaults to `website`. */
export function ogTypeForSchema(schemaType: SeoSchemaType | undefined): string {
  switch (schemaType) {
    case "Product":
      return "product";
    case "Person":
      return "profile";
    case "Service":
    case "Course":
      return "article";
    default:
      return "website";
  }
}
