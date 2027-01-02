import { describe, expect, it } from "vitest";
import { buildBreadcrumbsFromNav, type NavLink } from "./buildBreadcrumbs";

const links: NavLink[] = [
	{
		href: "/docs",
		label: "Docs",
		children: [
			{ href: "/docs/start", label: "Start" },
			{ href: "/docs/api", label: "API" },
		],
	},
	{ href: "/about", label: "About" },
];

describe("buildBreadcrumbsFromNav", () => {
	it("returns only Home on the root path", () => {
		expect(buildBreadcrumbsFromNav("/", links)).toEqual([
			{ label: "Home", url: "/" },
		]);
	});

	it("walks the deepest matching nav branch", () => {
		expect(buildBreadcrumbsFromNav("/docs/api", links)).toEqual([
			{ label: "Home", url: "/" },
			{ label: "Docs", url: "/docs" },
			{ label: "API", url: "/docs/api" },
		]);
	});

	it("honors a custom home crumb", () => {
		expect(
			buildBreadcrumbsFromNav("/about", links, {
				homeLabel: "Site",
				homeHref: "/home",
			}),
		).toEqual([
			{ label: "Site", url: "/home" },
			{ label: "About", url: "/about" },
		]);
	});
});
