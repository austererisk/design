import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import IconHome from "@tabler/icons-svelte-runes/icons/home-2";
import Breadcrumbs from "./Breadcrumbs.svelte";

describe("Breadcrumbs", () => {
	it("renders ancestor links, icon crumbs and the current page", () => {
		const { body } = render(Breadcrumbs, {
			props: {
				items: [
					{ label: "Home", url: "/", icon: IconHome },
					{ label: "Settings", url: "/settings" },
					{ label: "General" }
				]
			}
		});

		expect(body).toContain('href="/"');
		expect(body).toContain('aria-label="Home"');
		expect(body).toContain('href="/settings"');
		expect(body).toContain("Settings");
		expect(body).toContain('aria-current="page"');
		expect(body).toContain("General");
	});

	it("omits the separator when only the home crumb is present", () => {
		const { body } = render(Breadcrumbs, {
			props: {
				items: [{ label: "Home", url: "/" }]
			}
		});

		expect(body).toContain('aria-current="page"');
		expect(body).toContain("Home");
		expect(body).not.toContain("separator");
	});

	it("keeps every breadcrumb visible without a collapsed menu", () => {
		const { body } = render(Breadcrumbs, {
			props: {
				items: [
					{ label: "Home", url: "/", icon: IconHome },
					{ label: "Team settings", url: "/team/settings" },
					{ label: "Collections", url: "/team/collections" },
					{ label: "Tasks" }
				]
			}
		});

		expect(body).toContain('aria-label="Home"');
		expect(body).toContain("Team settings");
		expect(body).toContain("Collections");
		expect(body).toContain("Tasks");
		expect(body).not.toContain("More breadcrumbs");
	});

	it("keeps the home icon and trail when there are multiple ancestors", () => {
		const { body } = render(Breadcrumbs, {
			props: {
				items: [
					{ label: "Home", url: "/", icon: IconHome },
					{ label: "Tasks", url: "/team/c/tasks" },
					{ label: "Task 1" }
				]
			}
		});

		expect(body).toContain('aria-label="Home"');
		expect(body).toContain("Tasks");
		expect(body).toContain("Task 1");
		expect(body).not.toContain("breadcrumb-compact");
	});
});
