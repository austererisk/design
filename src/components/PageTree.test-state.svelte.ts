import type { PageTreeItem } from './PageTree.svelte';

export function createTreeProps(root: PageTreeItem, activeHref: string) {
	const state = $state({ root, activeHref });
	return state;
}
