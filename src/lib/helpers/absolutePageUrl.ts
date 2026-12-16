/**
 * Absolute page URL for canonical / og:url / JSON-LD.
 * Homepage (`/` or empty) is the origin with no trailing slash so it matches
 * svelte-sitemap `<loc>` values and other pathnames (`/about`, not `/about/`).
 */
export function absolutePageUrl(siteBase: string, pathname: string): string {
  const origin = siteBase.replace(/\/+$/, "");
  if (pathname === "" || pathname === "/") return origin;
  return `${origin}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}
