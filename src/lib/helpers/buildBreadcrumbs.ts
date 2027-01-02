import IconHome from "@tabler/icons-svelte-runes/icons/home-2";
import type { Breadcrumb } from "../types/ui.js";

export type NavLink = {
  href: string;
  label: string;
  children?: NavLink[];
};

type BuildBreadcrumbsFromNavOptions = {
  homeLabel?: string;
  homeHref?: string;
  homeIcon?: Breadcrumb["icon"] | null;
};

function normalizePathname(pathname: string): string {
  const trimmed = pathname.replace(/\/$/, "");
  return trimmed || "/";
}

function matchesPath(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function findDeepestPath(pathname: string, links: NavLink[]): NavLink[] {
  const matches = links
    .filter((link) => matchesPath(pathname, link.href))
    // oxlint-disable-next-line unicorn/no-array-sort -- toSorted is outside the configured browser targets.
    .sort((a, b) => b.href.length - a.href.length);

  for (const link of matches) {
    const path = [link];
    if (link.children?.length) {
      const childPath = findDeepestPath(pathname, link.children);
      if (childPath.length) return [...path, ...childPath];
    }
    return path;
  }

  return [];
}

/**
 * Build a breadcrumb trail from the current pathname and a nested nav link tree.
 * Works with any `{ href, label, children? }[]` shape (e.g. `WebsiteConfig.site.sidebar.links`).
 */
export function buildBreadcrumbsFromNav(
  pathname: string,
  links: NavLink[],
  { homeLabel = "Home", homeHref = "/", homeIcon = IconHome }: BuildBreadcrumbsFromNavOptions = {},
): Breadcrumb[] {
  const crumbs: Breadcrumb[] = [
    { label: homeLabel, url: homeHref, ...(homeIcon ? { icon: homeIcon } : {}) },
  ];
  const normalized = normalizePathname(pathname);

  if (normalized === "/") {
    return crumbs;
  }

  for (const link of findDeepestPath(normalized, links)) {
    crumbs.push({ label: link.label, url: link.href });
  }

  return crumbs;
}
