// @vitest-environment jsdom
import { flushSync, mount, unmount } from 'svelte';
import { describe, expect, it } from 'vitest';
import MobileNav from './MobileNav.svelte';

const items = ['inbox', 'map', 'comms', 'tasks', 'settings'].map((id) => ({
	id,
	label: id,
	href: `/${id}`
}));

describe('MobileNav', () => {
	it('omits bottom bar items from the drawer even when passed as separate objects', () => {
		const target = document.createElement('div');
		const component = mount(MobileNav, {
			target,
			props: {
				items,
				barItems: items.slice(0, 3).map((item) => ({ ...item })),
				dialogLabel: 'Navigation'
			}
		});
		flushSync();

		const barLinks = [...target.querySelectorAll('nav > a[href]')].map((link) =>
			link.getAttribute('href')
		);
		expect(barLinks).toEqual(['/inbox', '/map', '/comms']);

		const drawerLinks = [...target.querySelectorAll('.mobile-nav-grid a[href]')].map((link) =>
			link.getAttribute('href')
		);
		expect(drawerLinks).toEqual(['/tasks', '/settings']);

		const links = [...target.querySelectorAll('a[href]')].map((link) => link.getAttribute('href'));
		expect(links).toHaveLength(items.length);
		expect(new Set(links).size).toBe(items.length);

		expect(target.querySelector(".mobile-nav-spacer")).not.toBeNull();
		expect(target.querySelector(".mobile-nav-spacer")?.getAttribute("aria-hidden")).toBe("true");

		unmount(component);
	});

	it("keeps the section button icon-only with its accessible label", () => {
		const target = document.createElement("div");
		const component = mount(MobileNav, {
			target,
			props: {
				items,
				barItems: items.slice(0, 3),
				dialogLabel: "Navigation",
				hasSecondary: true
			}
		});
		flushSync();

		const sectionButton = target.querySelector<HTMLButtonElement>(
			'button[aria-label="Open Section"]'
		);
		expect(sectionButton).not.toBeNull();
		expect(sectionButton?.textContent?.trim()).toBe("");
		expect(target.querySelector(".mobile-nav-spacer")).toBeNull();

		unmount(component);
	});
});
