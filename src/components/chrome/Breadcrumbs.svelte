<script lang="ts">
	import type { Snippet } from "svelte";
	import type { Breadcrumb, DropdownMenuItem } from "../../lib/types/ui.js";
	import DropdownMenu from "../../primitives/DropdownMenu.svelte";
	import DotsIcon from "@tabler/icons-svelte-runes/icons/dots";

	type Props = {
		/** Full trail, including the app's home crumb. */
		items: Breadcrumb[];
		/**
		 * Controls pinned to the trailing edge — e.g. the dashboard recents
		 * dropdown. Apps without them omit it.
		 */
		rightAction?: Snippet | undefined;
		ariaLabel?: string | undefined;
	};

	const { items, rightAction, ariaLabel = "Breadcrumb" }: Props = $props();

	const displayTrail = $derived(items);
	const ancestors = $derived(displayTrail.slice(0, -1));
	const currentCrumb = $derived(displayTrail[displayTrail.length - 1]);
	const collapseAncestors = $derived(ancestors.length > 1);
	const overflowItems = $derived<DropdownMenuItem[]>(
		ancestors.map((crumb) => ({
			label: crumb.label,
			icon: crumb.icon,
			onclick: crumb.url
				? () => {
						window.location.assign(crumb.url!);
					}
				: undefined,
		})),
	);
</script>

{#snippet crumbContent(crumb: Breadcrumb)}
	{#if crumb.icon}
		{@const Icon = crumb.icon}
		<span class="breadcrumb-icon"><Icon aria-hidden="true" /></span>
	{:else}
		{crumb.label}
	{/if}
{/snippet}

<div class="breadcrumbs-shell">
	<div class="breadcrumbs no-print">
		<nav class="breadcrumb-trail" aria-label={ariaLabel}>
			{#if collapseAncestors}
				<span class="breadcrumb-collapsed">
					<span class="separator" aria-hidden="true">/</span>
					<DropdownMenu
						items={overflowItems}
						align="start"
						triggerProps={{
							icon: DotsIcon,
							variant: "icon",
							label: "…",
							hideLabel: true,
						}}
					/>
				</span>
				<span class="breadcrumb-expanded">
					{#each ancestors as crumb, i (crumb.url ?? `${crumb.label}-${i}`)}
						{#if i > 0}
							<span class="separator" aria-hidden="true">/</span>
						{/if}
						{#if crumb.url}
							<a
								href={crumb.url}
								class="breadcrumb"
								aria-label={crumb.icon ? crumb.label : undefined}
							>
								{@render crumbContent(crumb)}
							</a>
						{:else}
							<div class="breadcrumb">{@render crumbContent(crumb)}</div>
						{/if}
					{/each}
				</span>
			{:else}
				{#each ancestors as crumb, i (crumb.url ?? `${crumb.label}-${i}`)}
					{#if i > 0}
						<span class="separator" aria-hidden="true">/</span>
					{/if}
					{#if crumb.url}
						<a
							href={crumb.url}
							class="breadcrumb"
							aria-label={crumb.icon ? crumb.label : undefined}
						>
							{@render crumbContent(crumb)}
						</a>
					{:else}
						<div class="breadcrumb">{@render crumbContent(crumb)}</div>
					{/if}
				{/each}
			{/if}

			{#if currentCrumb}
				<span class="separator" aria-hidden="true">/</span>
				<div class="breadcrumb" aria-current="page">
					{@render crumbContent(currentCrumb)}
				</div>
			{/if}
		</nav>

		{#if rightAction}
			<div class="breadcrumbs-end">
				{@render rightAction()}
			</div>
		{/if}
	</div>
</div>

<style>
	.breadcrumbs-shell {
		grid-area: breadcrumbs;
		position: relative;
		height: var(--height-breadcrumbs);
		min-width: 0;
		z-index: var(--z-index-shell);
	}

	.breadcrumbs {
		height: 100%;
		display: flex;
		align-items: center;
		padding-left: max(var(--spacing-md), env(safe-area-inset-left, 0px));
		padding-right: max(var(--spacing-md), env(safe-area-inset-right, 0px));
		gap: var(--spacing-sm);
		position: relative;
	}

	.breadcrumb-trail {
		flex: 1 1 0%;
		min-width: 0;
		display: flex;
		align-items: center;
		gap: var(--spacing-sm);
		overflow: hidden;
		font-size: var(--font-size-breadcrumb);
		line-height: var(--line-height-truncate);
	}

	.separator {
		flex: 0 0 auto;
		color: var(--color-text-secondary);
		font-weight: var(--font-weight-bold);
	}

	.breadcrumbs-end {
		display: flex;
		align-items: center;
		gap: var(--spacing-sm);
		flex-shrink: 0;
		margin-left: auto;
	}

	.breadcrumb {
		all: unset;
		display: block;
		max-width: 14rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-weight: var(--font-weight-bold);
		text-transform: capitalize;
		color: var(--color-text-primary);
		flex: 0 1 auto;
		min-width: 0;
	}

	.breadcrumb:has(.breadcrumb-icon) {
		display: inline-flex;
		align-items: center;
		line-height: 1;
	}

	.breadcrumb-icon {
		display: inline-flex;
	}

	.breadcrumb-icon :global(svg) {
		width: var(--icon-size-default);
		height: var(--icon-size-default);
		stroke-width: var(--icon-stroke-width);
	}

	a.breadcrumb {
		cursor: pointer;
	}

	a.breadcrumb:hover {
		text-decoration: underline;
	}

	.breadcrumb-collapsed {
		display: none;
		align-items: center;
		gap: var(--spacing-sm);
	}

	.breadcrumb-expanded {
		display: contents;
	}

	@media (max-width: 768px) {
		.breadcrumb-collapsed {
			display: flex;
		}

		.breadcrumb-expanded {
			display: none;
		}
	}
</style>
