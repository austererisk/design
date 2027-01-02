const SCHEME_PATTERN = /^(?:[a-z][a-z0-9+.-]*:)/i;
// oxlint-disable-next-line eslint/no-control-regex -- reject control characters in untrusted hrefs
const CONTROL_PATTERN = /[\u0000-\u001f\u007f]/;

/**
 * Same-app route the SvelteKit router can handle (and preload) via a plain
 * `<a href>`. Accepts safe root-relative paths, hash links, and same-origin
 * relative/query forms; rejects every URL scheme and protocol-relative URLs.
 */
export function isAppHref(href: string | undefined): href is string {
	if (typeof href !== "string") return false;
	if (CONTROL_PATTERN.test(href)) return false;

	const value = href.trim();
	if (!value) return false;
	if (SCHEME_PATTERN.test(value)) return false;
	if (value.startsWith("//") || value.includes("\\")) return false;
	if (value.startsWith("/") || value.startsWith("#") || value.startsWith("?")) {
		return true;
	}

	// Plain relative paths stay on the same origin.
	return true;
}
