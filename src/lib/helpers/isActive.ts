const normalizeHref = (href: string) =>
	href !== "/" && href.endsWith("/") ? href.slice(0, -1) : href;

/**
 * Match `href` against an explicit `pathname`. UI components receive the path
 * from the app so the package does not import `$app/state`.
 */
export const isActive = (
	href: string,
	pathname: string,
	exact = false,
): boolean => {
	const normalizedHref = normalizeHref(href);
	const normalizedPathname = normalizeHref(pathname);

	if (exact) {
		return normalizedPathname === normalizedHref;
	}

	return (
		normalizedPathname === normalizedHref ||
		normalizedPathname.startsWith(normalizedHref + "/")
	);
};
