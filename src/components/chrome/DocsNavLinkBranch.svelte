<script lang="ts">
	import { onMount } from 'svelte';
	import type { SidebarNavLink } from '../../lib/types/configs.js';
	import { isActive } from '../../lib/helpers/isActive.js';
	import { navlinksStore } from '../../lib/store/navlinks.svelte.js';
	import ChevronDownIcon from "@tabler/icons-svelte-runes/icons/chevron-down";
	import NavLinkBranch from "./DocsNavLinkBranch.svelte";
	import { tooltip } from "../../lib/helpers/tooltip.svelte.js";

	type Props = {
		link: SidebarNavLink;
		depth?: number | undefined;
		onclick?: (() => void) | undefined;
		currentPath?: string | undefined;
	};

	const { link, depth = 0, onclick, currentPath = "" }: Props = $props();
	let hydrated = $state(false);
	onMount(() => {
		hydrated = true;
	});

	function hasActiveDescendant(item: SidebarNavLink): boolean {
		return (item.children ?? []).some(
			(child) =>
				isActive(child.href, currentPath, true) || hasActiveDescendant(child),
		);
	}

	function isLinkExpanded(item: SidebarNavLink) {
		const fallback = hasActiveDescendant(item);
		return hydrated ? navlinksStore.isExpanded(item.href, fallback) : fallback;
	}

	function toggleExpanded(event: MouseEvent, item: SidebarNavLink) {
		event.preventDefault();
		event.stopPropagation();
		navlinksStore.toggle(item.href, hasActiveDescendant(item));
	}
</script>

{#if link.children?.length}
	{const expanded = $derived(isLinkExpanded(link))}
	{const toggleLabel = $derived(`${expanded ? 'Collapse' : 'Expand'} ${link.label}`)}
	<div class="nav-branch">
		<div class="parent-row">
			<a
				href={link.href}
				data-active={isActive(link.href, currentPath, true)}
				class={{ parent: depth === 0, child: depth > 0 }}
				style:--depth={depth}
				target={link.newTab ? "_blank" : undefined}
				rel={link.newTab ? "noopener noreferrer" : undefined}
				{...onclick ? { onclick } : {}}
			>
				{link.label}
			</a>
			<button
				type="button"
				class={["expand-toggle", expanded && "expanded"]}
				aria-expanded={expanded}
				aria-label={toggleLabel}
				{@attach tooltip(toggleLabel)}
				onclick={(event) => toggleExpanded(event, link)}
			>
				<ChevronDownIcon />
			</button>
		</div>
		{#if expanded}
			<div class="v-stack child-links">
				{#each link.children as child (child.href)}
					<NavLinkBranch link={child} depth={depth + 1} {onclick} {currentPath} />
				{/each}
			</div>
		{/if}
	</div>
{:else}
	<a
		href={link.href}
		data-active={isActive(link.href, currentPath, true)}
		class={{ parent: depth === 0, child: depth > 0 }}
		style:--depth={depth}
		target={link.newTab ? "_blank" : undefined}
		rel={link.newTab ? "noopener noreferrer" : undefined}
		{...onclick ? { onclick } : {}}
	>
		{link.label}
	</a>
{/if}

<style>
	a {
		box-sizing: border-box;
		text-decoration: none;
		color: var(--color-text-secondary);
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		padding: var(--padding-navlink);
		height: var(--height-navlink);
		line-height: var(--height-navlink);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		min-width: 0;
		&[data-active="true"] {
			background-color: var(--color-bg-action);
			color: var(--color-text-primary);
		}
		&:hover {
			background-color: var(--color-bg-action);
		}
	}

	.parent-row {
		display: flex;
		align-items: center;
		gap: var(--spacing-xs);
		min-width: 0;
	}

	.parent-row a {
		flex: 1;
	}

	.expand-toggle {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: var(--height-navlink);
		height: var(--height-navlink);
		padding: 0;
		border: none;
		border-radius: var(--border-radius);
		background: transparent;
		color: var(--color-text-secondary);
		cursor: pointer;

		&:hover {
			background-color: var(--color-bg-action);
			color: var(--color-text-primary);
		}

		:global(svg) {
			transition: transform var(--transition-view-duration) var(--transition-view-easing);
		}

		&.expanded :global(svg) {
			transform: rotate(180deg);
		}
	}

	a.parent {
		font-weight: var(--font-weight-medium);
	}

	a.child {
		margin-left: calc(var(--spacing-sm) * var(--depth));
		font-size: var(--font-size-md);
		height: calc(var(--height-navlink) * 0.75);
		line-height: calc(var(--height-navlink) * 0.75);
	}
</style>
