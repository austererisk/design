<script lang="ts">
	import type { NavLinkProps } from '../../lib/types/ui.js';
	import { isActive } from '../../lib/helpers/isActive.js';
	import Tag from "../../components/Tag.svelte";

	const {
		label,
		icon: Icon,
		href,
		child = false,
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
		if (onclick) {
			event.preventDefault();
			onclick(event);
		}
	};
</script>

<a
	data-active={activeDerived}
	data-child={child}
	{href}
	aria-current={activeDerived ? "page" : undefined}
	onclick={onclick ? handleClick : undefined}
>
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
</a>

{@render children?.()}

<style>
	a {
		all: unset;
		box-sizing: border-box;
		height: var(--height-navlink);
		min-height: var(--height-navlink);
		flex-shrink: 0;
		display: inline-flex;
		align-items: center;
		gap: var(--gap-button);
		padding: var(--padding-navlink);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-normal);
		cursor: pointer;
		min-width: 0;
		overflow: hidden;
		text-decoration: none;
		text-transform: capitalize;
		width: 100%;
		border-radius: var(--border-radius);
		color: var(--color-text-primary);
		&:focus-visible {
			outline: 2px solid var(--color-focus);
			outline-offset: 2px;
		}
		&:hover {
			background-color: var(--color-bg-hover);
		}
		&[data-active="true"] {
			background-color: var(--color-bg-hover);
			font-weight: var(--font-weight-bold);
		}
		&[data-child="true"] {
			margin-left: var(--spacing-md);
			padding-left: var(--spacing-sm);
		}
	}

	.icon :global(svg) {
		color: var(--color-text-secondary);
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
