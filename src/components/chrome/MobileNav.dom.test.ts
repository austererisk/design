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
				barItems: items.slice(0, 4).map((item) => ({ ...item })),
				dialogLabel: 'Navigation'
			}
		});
		flushSync();

		const barLinks = [...target.querySelectorAll('nav > a[href]')].map((link) =>
			link.getAttribute('href')
		);
		expect(barLinks).toEqual(['/inbox', '/map', '/comms', '/tasks']);

		const drawerLinks = [...target.querySelectorAll('.mobile-nav-grid a[href]')].map((link) =>
			link.getAttribute('href')
		);
		expect(drawerLinks).toEqual(['/settings']);

		const links = [...target.querySelectorAll('a[href]')].map((link) => link.getAttribute('href'));
		expect(links).toHaveLength(items.length);
		expect(new Set(links).size).toBe(items.length);
		expect(target.querySelector('button[aria-label="Open Section"]')).toBeNull();
		expect(target.querySelectorAll('nav button')).toHaveLength(1);

		unmount(component);
	});

	it('uses the first four items for the bar by default', () => {
		const target = document.createElement('div');
		const component = mount(MobileNav, {
			target,
			props: {
				items,
				dialogLabel: 'Navigation'
			}
		});
		flushSync();

		const barLinks = [...target.querySelectorAll('nav > a[href]')].map((link) =>
			link.getAttribute('href')
		);
		expect(barLinks).toEqual(['/inbox', '/map', '/comms', '/tasks']);

		const drawerLinks = [...target.querySelectorAll('.mobile-nav-grid a[href]')].map((link) =>
			link.getAttribute('href')
		);
		expect(drawerLinks).toEqual(['/settings']);

		unmount(component);
	});
});
