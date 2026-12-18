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
	it('keeps an active ancestor collapsed after the user closes it', () => {
		const target = document.createElement('div');
		const props = createTreeProps(root, '/child');
		const component = mount(PageTree, { target, props });
		flushSync();

		expect(target.textContent).toContain('Child');
		const toggle = target.querySelector<HTMLButtonElement>('button[aria-label="Collapse Parent"]');
		expect(toggle?.getAttribute('aria-expanded')).toBe('true');
		toggle!.click();
		flushSync();

		expect(target.textContent).not.toContain('Child');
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
		target.querySelector<HTMLButtonElement>('button[aria-label="Collapse Parent"]')!.click();
		flushSync();
		expect(target.textContent).not.toContain('Child');

		props.root = { ...root, children: [root.children![0], other] };
		props.activeHref = '/other-child';
		flushSync();

		expect(target.textContent).toContain('Other child');
		const otherToggle = target.querySelector<HTMLButtonElement>(
			'button[aria-label="Collapse Other"]'
		);
		expect(otherToggle?.getAttribute('aria-expanded')).toBe('true');
		unmount(component);
	});
});
