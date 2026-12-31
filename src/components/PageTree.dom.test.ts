// @vitest-environment jsdom
import { flushSync, mount, unmount } from 'svelte';
import { describe, expect, it } from 'vitest';
import PageTree, { type PageTreeItem } from './PageTree.svelte';
import { createTreeProps } from './PageTree.test-state.svelte';

const root: PageTreeItem = {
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

describe('PageTree', () => {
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
		const component = mount(PageTree, { target, props });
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
		const component = mount(PageTree, { target, props });
		flushSync();

		const parent = target.querySelector<HTMLAnchorElement>('a[href="/parent"]');
		const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
		parent?.dispatchEvent(event);
		flushSync();

		expect(event.defaultPrevented).toBe(true);
		expect(parent?.getAttribute('data-expanded')).toBe('false');
		expect(target.textContent).not.toContain('Child');
		unmount(component);
	});

	it('does not toggle the tree on modifier-click navigation', () => {
		const target = document.createElement('div');
		const props = createTreeProps(root, '/child');
		const component = mount(PageTree, { target, props });
		flushSync();

		clickLink(target, '/parent', { ctrlKey: true });

		expect(target.textContent).toContain('Child');
		const parent = target.querySelector<HTMLAnchorElement>('a[href="/parent"]');
		expect(parent?.getAttribute('data-expanded')).toBe('true');
		unmount(component);
	});

	it('reopens an active ancestor when the active page changes', () => {
		const target = document.createElement('div');
		const other: PageTreeItem = {
			id: 'other',
			label: 'Other',
			href: '/other',
			children: [{ id: 'other-child', label: 'Other child', href: '/other-child' }]
		};
		const props = createTreeProps(root, '/child');
		const component = mount(PageTree, { target, props });
		flushSync();
		clickLink(target, '/parent');
		expect(target.textContent).not.toContain('Child');

		props.root = { ...root, children: [root.children![0], other] };
		props.activeHref = '/other-child';
		flushSync();

		expect(target.textContent).toContain('Other child');
		const otherLink = target.querySelector<HTMLAnchorElement>('a[href="/other"]');
		expect(otherLink?.getAttribute('data-expanded')).toBe('true');
		unmount(component);
	});

	it('opens active ancestors when tree data loads for the same active href', () => {
		const target = document.createElement('div');
		const emptyRoot: PageTreeItem = { id: 'root', label: 'Home', children: [] };
		const props = createTreeProps(emptyRoot, '/child');
		const component = mount(PageTree, { target, props });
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
		const staticRoot: PageTreeItem = {
			id: 'root',
			label: 'Root',
			children: [{ id: 'child', label: 'Child', href: '/child' }]
		};
		const component = mount(PageTree, { target, props: { root: staticRoot } });
		flushSync();

		expect(target.querySelector('a[href="/root"]')).toBeNull();
		expect(target.querySelector('.tree-label')?.textContent?.trim()).toBe('Root');
		expect(target.querySelector('a[href="/child"]')).not.toBeNull();
		unmount(component);
	});

	it('hides the root row and starts children at depth zero', () => {
		const target = document.createElement('div');
		const component = mount(PageTree, {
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
