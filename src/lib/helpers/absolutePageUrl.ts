/**
 * Join a site-relative path to the site origin, normalizing slashes through the
 * URL parser. Homepage (`/` or empty) is the origin with no trailing slash so it
 * matches svelte-sitemap `<loc>` values and other pathnames (`/about`, not
 * `/about/`).
 */
export function resolveSiteUrl(siteBase: string, pathname: string): string {
  const origin = siteBase.replace(/\/+$/, "");
  if (pathname === "" || pathname === "/") return origin;
  const relativePath = pathname.replace(/^\/+/, "");
  try {
    return new URL(relativePath, `${origin}/`).href;
  } catch {
    return `${origin}/${relativePath}`;
  }
}

/**
 * Absolute page URL for canonical / og:url / JSON-LD.
 */
export function absolutePageUrl(siteBase: string, pathname: string): string {
  return resolveSiteUrl(siteBase, pathname);
}
