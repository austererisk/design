<script lang="ts">
	import IconChevronRight from '@tabler/icons-svelte-runes/icons/chevron-right';
	import { tooltip } from '../lib/helpers/tooltip.svelte.js';

	export interface PageTreeItem {
		id: string;
		label: string;
		href: string;
		children?: PageTreeItem[];
	}

	interface Props {
		root: PageTreeItem;
		activeHref?: string;
		label?: string;
		maxDepth?: number;
	}

	let { root, activeHref, label = 'Pages', maxDepth = 100 }: Props = $props();

	let expanded = $state<Record<string, boolean>>({});

	interface Row {
		node: PageTreeItem;
		depth: number;
		key: string;
	}

	function isOpen(node: PageTreeItem): boolean {
		return expanded[node.id] ?? true;
	}

	function toggle(node: PageTreeItem): void {
		expanded[node.id] = !isOpen(node);
	}

	function findPath(node: PageTreeItem, href: string): PageTreeItem[] | null {
		const stack = [
			{
				node,
				path: [node],
				depth: 0,
				trail: new Set<PageTreeItem>([node]),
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
		const stack = [
			{ node: root, depth: 0, key: root.id, trail: new Set<PageTreeItem>([root]) },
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

	let expandedForHref: string | undefined | null = null;

	$effect(() => {
		if (expandedForHref === activeHref) return;
		expandedForHref = activeHref;
		if (!activeHref) return;
		const path = findPath(root, activeHref);
		if (!path) return;
		for (const node of path.slice(0, -1)) {
			if (expanded[node.id] === false) expanded[node.id] = true;
		}
	});
</script>

<nav class="page-tree" aria-label={label}>
	{#each rows as row (row.key)}
		{const open = $derived(isOpen(row.node))}
		{const toggleLabel = $derived(`${open ? 'Collapse' : 'Expand'} ${row.node.label}`)}
		<div class="page-row" style={`padding-left: calc(var(--spacing-md) * ${row.depth})`}>
			{#if (row.node.children?.length ?? 0) > 0}
				<button
					type="button"
					class="tree-toggle"
					aria-expanded={open}
					aria-label={toggleLabel}
					{@attach tooltip(toggleLabel)}
					onclick={() => toggle(row.node)}
				>
					<IconChevronRight aria-hidden="true" />
				</button>
			{:else}
				<span class="tree-toggle-spacer" aria-hidden="true"></span>
			{/if}
			<a
				href={row.node.href}
				class={["tree-page", activeHref !== undefined && row.node.href === activeHref && "active"]}
				aria-current={activeHref !== undefined && row.node.href === activeHref ? 'page' : undefined}
			>
				{row.node.label}
			</a>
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
		overflow: auto;
	}

	.page-row {
		display: flex;
		align-items: center;
		gap: var(--spacing-xs);
		min-height: var(--height-toggle);
	}

	.tree-toggle {
		display: inline-grid;
		flex: 0 0 var(--height-toggle);
		place-items: center;
		width: var(--height-toggle);
		height: var(--height-toggle);
		padding: 0;
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		background: transparent;
		color: var(--color-text-secondary);
		cursor: pointer;
	}

	.tree-toggle:hover,
	.tree-toggle:active {
		background: var(--color-bg-hover);
		color: var(--color-text-primary);
	}

	.tree-toggle:focus-visible {
		border-color: var(--color-focus);
	}

	.tree-toggle :global(svg) {
		transition: transform var(--transition-view-duration) var(--transition-view-easing);
	}

	.tree-toggle[aria-expanded="true"] :global(svg) {
		transform: rotate(90deg);
	}

	.tree-toggle-spacer {
		flex: 0 0 var(--height-toggle);
		width: var(--height-toggle);
		height: var(--height-toggle);
	}

	.tree-page {
		display: flex;
		flex: 1;
		align-items: center;
		min-width: 0;
		padding: var(--spacing-sm);
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		color: var(--color-text-primary);
		font-size: var(--font-size-sm);
		text-decoration: none;
		&:focus-visible {
			border-color: var(--color-focus);
		}
	}

	.tree-page:hover,
	.tree-page:active {
		background: var(--color-bg-hover);
	}

	.tree-page.active {
		background: var(--color-bg-secondary);
		color: var(--color-text-primary);
	}
</style>
