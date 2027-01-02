<script lang="ts">
	import IconChevronRight from '@tabler/icons-svelte-runes/icons/chevron-right';
	import NavLink from '../primitives/buttons/NavLink.svelte';

	export interface NavTreeItem {
		id: string;
		label: string;
		/** Omit to show a non-interactive row label. */
		href?: string | undefined;
		newTab?: boolean | undefined;
		children?: NavTreeItem[];
	}

	interface Props {
		root: NavTreeItem;
		activeHref?: string;
		label?: string;
		maxDepth?: number;
		/** Omit the root row and start with its children at depth zero. */
		hideRoot?: boolean;
		onNavigate?: (() => void) | undefined;
	}

	let {
		root,
		activeHref,
		label = 'Pages',
		maxDepth = 100,
		hideRoot = false,
		onNavigate,
	}: Props = $props();

	let expanded = $state<Record<string, boolean>>({});

	interface Row {
		node: NavTreeItem;
		depth: number;
		key: string;
	}

	function isOpen(node: NavTreeItem): boolean {
		return expanded[node.id] ?? false;
	}

	const collapsedByUser = new Set<string>();

	function toggle(node: NavTreeItem): void {
		const next = !isOpen(node);
		expanded[node.id] = next;
		if (next) collapsedByUser.delete(node.id);
		else collapsedByUser.add(node.id);
	}

	function handleLinkClick(node: NavTreeItem, hasChildren: boolean, event: MouseEvent): void {
		if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
			return;
		}
		const active = node.href === activeHref;
		if (active) event.preventDefault();
		if (hasChildren) toggle(node);
		onNavigate?.();
	}

	function findPath(node: NavTreeItem, href: string): NavTreeItem[] | null {
		const stack = [
			{
				node,
				path: [node],
				depth: 0,
				trail: new Set<NavTreeItem>([node]),
			},
		];
		while (stack.length > 0) {
			const frame = stack.pop()!;
			if (frame.depth >= maxDepth) continue;
			if (frame.node.href === href) return frame.path;
			for (let index = frame.node.children?.length ?? 0; index > 0; index -= 1) {
				const child = frame.node.children![index - 1]!;
				if (frame.trail.has(child)) continue;
				stack.push({
					node: child,
					path: [...frame.path, child],
					depth: frame.depth + 1,
					trail: new Set(frame.trail).add(child),
				});
			}
		}
		return null;
	}

	const rows = $derived.by(() => {
		const result: Row[] = [];
		const stack = hideRoot
			? (root.children ?? [])
					.map((child) => ({
						node: child,
						depth: 0,
						key: `${root.id}/${child.id}`,
						trail: new Set<NavTreeItem>([root, child]),
					}))
					.reverse()
			: [
					{ node: root, depth: 0, key: root.id, trail: new Set<NavTreeItem>([root]) },
				];
		while (stack.length > 0) {
			const { node, depth, key, trail } = stack.pop()!;
			if (depth >= maxDepth) continue;
			result.push({ node, depth, key });
			if ((node.children?.length ?? 0) > 0 && isOpen(node)) {
				for (let index = node.children!.length - 1; index >= 0; index -= 1) {
					const child = node.children![index]!;
					if (trail.has(child)) continue;
					stack.push({
						node: child,
						depth: depth + 1,
						key: `${key}/${child.id}`,
						trail: new Set(trail).add(child),
					});
				}
			}
		}
		return result;
	});

	let previousActiveHref: string | undefined | null = null;

	$effect(() => {
		const href = activeHref;
		const path = href ? findPath(root, href) : null;
		if (previousActiveHref !== href) {
			previousActiveHref = href;
			collapsedByUser.clear();
		}
		if (!href || !path) return;
		for (const node of path.slice(0, -1)) {
			if (collapsedByUser.has(node.id)) continue;
			if (expanded[node.id] !== true) expanded[node.id] = true;
		}
	});
</script>

<nav class="page-tree" aria-label={label}>
	{#each rows as row (row.key)}
		{const open = $derived(isOpen(row.node))}
		{const hasChildren = $derived((row.node.children?.length ?? 0) > 0)}
		{const active = $derived(activeHref !== undefined && row.node.href === activeHref)}
		<div class="page-row">
			{#if row.node.href !== undefined}
				<div class="tree-link">
					<NavLink
						href={row.node.href}
						label={row.node.label}
						icon={hasChildren ? IconChevronRight : undefined}
						expanded={hasChildren ? open : undefined}
						depth={row.depth}
						target={row.node.newTab ? '_blank' : undefined}
						rel={row.node.newTab ? 'noopener noreferrer' : undefined}
						{active}
						onclick={(event) => handleLinkClick(row.node, hasChildren, event)}
					/>
				</div>
			{:else}
				<span
					class="tree-label"
					style={`margin-left: calc(var(--spacing-md) * ${row.depth})`}
				>
					{row.node.label}
				</span>
			{/if}
		</div>
	{/each}
</nav>

<style>
	.page-tree {
		display: flex;
		flex: 1;
		min-height: 0;
		flex-direction: column;
		gap: var(--spacing-xs);
		overflow-x: hidden;
		overflow-y: auto;
	}

	.page-row {
		display: flex;
		align-items: center;
		min-height: var(--height-navlink);
	}

	.tree-link {
		flex: 1;
		min-width: 0;
	}

	.tree-label {
		display: flex;
		flex: 1;
		align-items: center;
		min-width: 0;
		height: var(--height-navlink);
		padding: var(--padding-navlink);
		color: var(--color-text-primary);
		font-size: var(--font-size-md);
	}
</style>
