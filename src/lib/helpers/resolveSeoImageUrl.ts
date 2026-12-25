import type { ImageSource } from '../types/configs.js';
import { resolveSiteUrl } from "./absolutePageUrl.js";

export type SeoImage = ImageSource | undefined;

function extractImageSrc(image: SeoImage): string | undefined {
  if (!image) return undefined;
  if (typeof image === "string") return image;
  if (typeof image.img?.src === "string") return image.img.src;
  return undefined;
}

function toAbsoluteUrl(siteBase: string, src: string): string {
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:") ||
    src.startsWith("blob:")
  ) {
    return src;
  }
  if (src.startsWith("//")) {
    try {
      return new URL(src, `${siteBase.replace(/\/+$/, "")}/`).href;
    } catch {
      return src;
    }
  }
  return resolveSiteUrl(siteBase, src);
}

/** Resolves a Vite asset path or Picture import to an absolute URL for meta tags. */
export function resolveSeoImageUrl(
  siteBase: string,
  image: SeoImage,
  fallback?: SeoImage,
): string | undefined {
  const src = extractImageSrc(image) || extractImageSrc(fallback);
  if (!src) return undefined;
  return toAbsoluteUrl(siteBase, src);
}

/** Width and height from a Picture import for Open Graph image meta tags. */
export function resolveSeoImageDimensions(
  image: SeoImage,
  fallback?: SeoImage,
): { width?: number; height?: number } {
  for (const candidate of [image, fallback]) {
    if (candidate && typeof candidate !== "string" && candidate.img?.w && candidate.img?.h) {
      return { width: candidate.img.w, height: candidate.img.h };
    }
  }
  return {};
}
