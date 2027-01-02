import IconHome from "@tabler/icons-svelte-runes/icons/home-2";
import { describe, expect, it } from "vitest";
import { buildBreadcrumbsFromNav, type NavLink } from "./buildBreadcrumbs";

const homeCrumb = { label: "Home", url: "/", icon: IconHome };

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
		expect(buildBreadcrumbsFromNav("/", links)).toEqual([homeCrumb]);
	});

	it("walks the deepest matching nav branch", () => {
		expect(buildBreadcrumbsFromNav("/docs/api", links)).toEqual([
			homeCrumb,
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
			{ label: "Site", url: "/home", icon: IconHome },
			{ label: "About", url: "/about" },
		]);
	});

	it("can omit the home icon", () => {
		expect(
			buildBreadcrumbsFromNav("/", links, { homeIcon: null }),
		).toEqual([{ label: "Home", url: "/" }]);
	});
});
