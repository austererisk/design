import type { NavTreeItem } from './NavTree.svelte';

export function createTreeProps(root: NavTreeItem, activeHref: string) {
	const state = $state({ root, activeHref });
	return state;
}
