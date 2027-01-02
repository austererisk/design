<script lang="ts">
	import type { NavLinkProps } from '../../lib/types/ui.js';
	import { isActive } from '../../lib/helpers/isActive.js';
	import Tag from "../../components/Tag.svelte";

	const {
		label,
		icon: Icon,
		href,
		target,
		rel,
		child = false,
		depth = 0,
		expanded,
		onclick,
		tags,
		children,
		avatar,
		active,
		currentPath,
	}: NavLinkProps = $props();

	const activeDerived = $derived(
		active ??
			(href && currentPath
				? isActive(href, currentPath)
				: undefined),
	);

	const handleClick = (event: MouseEvent) => {
		onclick?.(event);
	};
</script>

{#snippet content()}
	{#if avatar}
		<span class="mark">{@render avatar()}</span>
	{:else if Icon}
		<span class="mark icon"><Icon /></span>
	{/if}
	<span class="label">{label}</span>
	{#if tags}
		{#each tags as tag (`${tag.label}:${tag.color}`)}
			<Tag color={tag.color} label={tag.label} />
		{/each}
	{/if}
{/snippet}

{#if href}
	<a
		class="nav-link"
		data-active={activeDerived}
		data-child={child}
		data-depth={depth}
		data-expanded={expanded}
		style:--navlink-depth={depth}
		{href}
		{target}
		{rel}
		aria-current={activeDerived ? "page" : undefined}
		aria-expanded={expanded}
		onclick={onclick ? handleClick : undefined}
	>
		{@render content()}
	</a>
{:else}
	<button
		type="button"
		class="nav-link"
		data-active={activeDerived}
		data-child={child}
		data-depth={depth}
		data-expanded={expanded}
		style:--navlink-depth={depth}
		aria-expanded={expanded}
		onclick={handleClick}
	>
		{@render content()}
	</button>
{/if}

{@render children?.()}

<style>
	.nav-link {
		all: unset;
		box-sizing: border-box;
		height: var(--height-navlink);
		min-height: var(--height-navlink);
		flex-shrink: 0;
		display: inline-flex;
		align-items: center;
		padding: var(--padding-navlink);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-normal);
		cursor: pointer;
		min-width: 0;
		overflow: hidden;
		text-decoration: none;
		width: 100%;
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		color: var(--color-text-primary);
		gap: calc(var(--gap-button) - 2px);
		&:focus-visible {
			border-color: var(--color-focus);
		}
		&:hover {
			background-color: var(--color-bg-hover);
		}
		&[data-active="true"] {
			background-color: var(--color-bg-hover);
			font-weight: var(--font-weight-medium);
		}
		&[data-child="true"] {
			margin-left: var(--spacing-md);
			padding-left: var(--spacing-sm);
		}
		&[data-depth]:not([data-depth="0"]) {
			padding-left: calc(
				var(--spacing-sm) + var(--spacing-md) * var(--navlink-depth, 0)
			);
		}
	}

	.icon :global(svg) {
		width: var(--icon-size-navlink);
		height: var(--icon-size-navlink);
		color: var(--color-text-secondary);
		transition: transform var(--transition-view-duration) var(--transition-view-easing);
	}

	.nav-link[data-expanded="true"] .icon :global(svg) {
		transform: rotate(90deg);
	}

	.mark {
		display: inline-flex;
		flex: none;
	}

	.label {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
