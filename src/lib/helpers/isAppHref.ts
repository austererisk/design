/** Same-app route the SvelteKit router can handle (and preload) via a plain `<a href>`. */
export function isAppHref(href: string | undefined): href is string {
  return Boolean(href) && !/^(https?:|mailto:|tel:)/i.test(href ?? "");
}
