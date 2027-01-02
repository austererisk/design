// @vitest-environment jsdom
import { flushSync, mount, unmount } from 'svelte';
import { describe, expect, it } from 'vitest';
import NavTree, { type NavTreeItem } from './NavTree.svelte';
import { createTreeProps } from './NavTree.test-state.svelte';

const root: NavTreeItem = {
	id: 'root',
	label: 'Home',
	href: '/home',
	children: [
		{
			id: 'parent',
			label: 'Parent',
			href: '/parent',
			children: [{ id: 'child', label: 'Child', href: '/child' }]
		}
	]
};

describe('NavTree', () => {
	function clickLink(target: HTMLElement, href: string, init: MouseEventInit = {}): void {
		const link = target.querySelector<HTMLAnchorElement>(`a[href="${href}"]`);
		if (!link) throw new Error(`Link ${href} was not found`);
		const event = new MouseEvent('click', {
			bubbles: true,
			cancelable: true,
			...init
		});
		link.addEventListener('click', (click) => click.preventDefault(), { once: true });
		link.dispatchEvent(event);
		flushSync();
	}

	it('keeps an active ancestor collapsed after the user closes it', () => {
		const target = document.createElement('div');
		const props = createTreeProps(root, '/child');
		const component = mount(NavTree, { target, props });
		flushSync();

		expect(target.textContent).toContain('Child');
		const parent = target.querySelector<HTMLAnchorElement>('a[href="/parent"]');
		expect(parent?.getAttribute('data-expanded')).toBe('true');
		clickLink(target, '/parent');

		expect(target.textContent).not.toContain('Child');
		expect(parent?.getAttribute('data-expanded')).toBe('false');
		unmount(component);
	});

	it('toggles an active parent link without navigating', () => {
		const target = document.createElement('div');
		const props = createTreeProps(root, '/parent');
		const component = mount(NavTree, { target, props });
		flushSync();

		const parent = target.querySelector<HTMLAnchorElement>('a[href="/parent"]');
		const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
		parent?.dispatchEvent(event);
		flushSync();

		expect(event.defaultPrevented).toBe(true);
		expect(parent?.getAttribute('data-expanded')).toBe('true');
		expect(target.textContent).toContain('Child');
		unmount(component);
	});

	it('calls onNavigate for active and inactive link clicks', () => {
		const target = document.createElement('div');
		let navigations = 0;
		const component = mount(NavTree, {
			target,
			props: { root, activeHref: '/child', onNavigate: () => (navigations += 1) }
		});
		flushSync();

		clickLink(target, '/child');
		clickLink(target, '/parent');
		expect(navigations).toBe(2);
		unmount(component);
	});

	it('does not toggle the tree on modifier-click navigation', () => {
		const target = document.createElement('div');
		const props = createTreeProps(root, '/child');
		const component = mount(NavTree, { target, props });
		flushSync();

		clickLink(target, '/parent', { ctrlKey: true });

		expect(target.textContent).toContain('Child');
		const parent = target.querySelector<HTMLAnchorElement>('a[href="/parent"]');
		expect(parent?.getAttribute('data-expanded')).toBe('true');
		unmount(component);
	});

	it('reopens an active ancestor when the active page changes', () => {
		const target = document.createElement('div');
		const other: NavTreeItem = {
			id: 'other',
			label: 'Other',
			href: '/other',
			children: [{ id: 'other-child', label: 'Other child', href: '/other-child' }]
		};
		const props = createTreeProps(root, '/child');
		const component = mount(NavTree, { target, props });
		flushSync();
		clickLink(target, '/parent');
		expect(target.textContent).not.toContain('Child');

		props.root = { ...root, children: [root.children![0]!, other] };
		props.activeHref = '/other-child';
		flushSync();

		expect(target.textContent).toContain('Other child');
		const otherLink = target.querySelector<HTMLAnchorElement>('a[href="/other"]');
		expect(otherLink?.getAttribute('data-expanded')).toBe('true');
		unmount(component);
	});

	it('opens active ancestors when tree data loads for the same active href', () => {
		const target = document.createElement('div');
		const emptyRoot: NavTreeItem = { id: 'root', label: 'Home', children: [] };
		const props = createTreeProps(emptyRoot, '/child');
		const component = mount(NavTree, { target, props });
		flushSync();
		expect(target.textContent).not.toContain('Child');

		props.root = root;
		flushSync();

		expect(target.textContent).toContain('Child');
		const parent = target.querySelector<HTMLAnchorElement>('a[href="/parent"]');
		expect(parent?.getAttribute('data-expanded')).toBe('true');
		unmount(component);
	});

	it('renders an item without href as a static label', () => {
		const target = document.createElement('div');
		const staticRoot: NavTreeItem = {
			id: 'root',
			label: 'Root',
			children: [{ id: 'child', label: 'Child', href: '/child' }]
		};
		const component = mount(NavTree, {
			target,
			props: { root: staticRoot, activeHref: '/child' }
		});
		flushSync();

		expect(target.querySelector('a[href="/root"]')).toBeNull();
		expect(target.querySelector('.tree-label')?.textContent?.trim()).toBe('Root');
		expect(target.querySelector('a[href="/child"]')).not.toBeNull();
		unmount(component);
	});

	it('starts branches collapsed when no active path matches', () => {
		const target = document.createElement('div');
		const component = mount(NavTree, { target, props: { root } });
		flushSync();

		const home = target.querySelector<HTMLAnchorElement>('a[href="/home"]');
		expect(home?.getAttribute('data-expanded')).toBe('false');
		expect(target.textContent).not.toContain('Parent');
		unmount(component);
	});

	it('hides the root row and starts children at depth zero', () => {
		const target = document.createElement('div');
		const component = mount(NavTree, {
			target,
			props: { root, activeHref: '/child', hideRoot: true }
		});
		flushSync();

		expect(target.textContent).not.toContain('Home');
		const links = [...target.querySelectorAll('a')];
		expect(links.map((link) => link.textContent?.trim())).toEqual(['Parent', 'Child']);
		expect(links[0]?.getAttribute('data-depth')).toBe('0');
		expect(links[0]?.getAttribute('data-expanded')).toBe('true');
		expect(links[1]?.getAttribute('data-depth')).toBe('1');
		unmount(component);
	});
});
