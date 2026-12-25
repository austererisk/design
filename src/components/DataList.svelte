<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import type { DataListItem } from "../lib/types/data-list.js";

	type Props = {
		items: DataListItem[];
	} & HTMLAttributes<HTMLUListElement>;

	const { items, ...restProps }: Props = $props();

	const validatedItems = $derived.by(() => {
		for (const item of items) {
			const entry = item as { id: string; href?: string; action?: unknown };
			if (entry.href && entry.action) {
				throw new Error(
					`DataList item "${entry.id}" cannot have both href and action.`
				);
			}
		}
		return items;
	});

	function fireClick(item: DataListItem): void {
		item.onclick?.(
			new MouseEvent("click", { bubbles: true, cancelable: true })
		);
	}

	function handleItemKeydown(event: KeyboardEvent, item: DataListItem): void {
		if (event.key === "Enter") {
			event.preventDefault();
			fireClick(item);
		} else if (event.key === " ") {
			event.preventDefault();
		}
	}

	function handleItemKeyup(event: KeyboardEvent, item: DataListItem): void {
		if (event.key !== " ") return;
		event.preventDefault();
		fireClick(item);
	}
</script>

{#snippet propertyList(item: DataListItem)}
	<div class="data-list-properties">
		{#each item.properties as property, index (`${item.id}-${property.label ?? ""}-${index}`)}
			<div
				class="data-list-property"
				data-color={property.color}
				data-size={property.size}
				data-weight={property.weight}
			>
				{#if property.label}
					<div class="data-list-label">{property.label}</div>
				{/if}
				<div class="data-list-value">
					{#if property.icon}
						{const Icon = $derived(property.icon)}
						<span class="data-list-icon" aria-hidden="true">
							<Icon />
						</span>
					{/if}
					{#if property.component}
						{const PropertyComponent = $derived(property.component)}
						<span class="data-list-component">
							<PropertyComponent value={property.value} {...property.componentProps} />
						</span>
					{:else if property.href}
						<a class="data-list-link" href={property.href}>{property.value ?? ""}</a>
					{:else}
						<span class="data-list-text">{property.value ?? ""}</span>
					{/if}
				</div>
			</div>
		{/each}
	</div>
{/snippet}

<ul class="data-list" {...restProps}>
	{#each validatedItems as item (item.id)}
		{const clickable = $derived(
			Boolean(item.onclick) &&
				!item.href &&
				!item.action &&
				!item.properties.some((property) => property.href || property.component)
		)}
		{#if item.href}
			<li class="data-list-item" data-active={item.active ? "true" : undefined}>
				<a
					class="data-list-item-link"
					href={item.href}
					aria-current={item.active ? "page" : undefined}
					onclick={item.onclick ? (event) => item.onclick?.(event) : undefined}
				>
					{@render propertyList(item)}
				</a>
			</li>
		{:else}
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<li
				class="data-list-item"
				data-active={item.active ? "true" : undefined}
				data-clickable={item.onclick ? "" : undefined}
				role={clickable ? "button" : undefined}
				tabindex={clickable ? 0 : undefined}
				onclick={item.onclick ? (event) => item.onclick?.(event) : undefined}
				onkeydown={clickable ? (event) => handleItemKeydown(event, item) : undefined}
				onkeyup={clickable ? (event) => handleItemKeyup(event, item) : undefined}
			>
				<div class="data-list-item-content">
					{@render propertyList(item)}
					{#if item.action}
						{const ActionComponent = $derived(item.action.component)}
						<div class="data-list-action">
							<ActionComponent {...item.action.componentProps} />
						</div>
					{/if}
				</div>
			</li>
		{/if}
	{/each}
</ul>

<style>
	.data-list {
		display: flex;
		flex-direction: column;
		margin: 0;
		padding: 0;
		list-style: none;
		min-inline-size: 0;
		border: var(--border-default);
		border-radius: var(--border-radius);
		overflow: hidden;
	}

	.data-list-item {
		position: relative;
		min-inline-size: 0;
	}

	.data-list-item:not(:last-child)::after {
		position: absolute;
		inset-inline: 0;
		inset-block-end: 0;
		border-bottom: var(--border-default);
		content: "";
		pointer-events: none;
	}

	.data-list-item-content,
	.data-list-item-link {
		box-sizing: border-box;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--spacing-md);
		inline-size: 100%;
		min-inline-size: 0;
		min-block-size: calc(var(--height-button) + var(--spacing-sm) * 2);
		padding: var(--spacing-sm) var(--spacing-md);
	}

	.data-list-item-link {
		color: inherit;
		text-decoration: none;
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
	}

	.data-list-properties {
		display: flex;
		flex: 1;
		flex-direction: column;
		gap: var(--spacing-sm);
		min-inline-size: 0;
	}

	.data-list-action {
		display: flex;
		flex: 0 0 auto;
		align-items: center;
	}

	@media screen and (max-width: 768px) {
		.data-list-item-content,
		.data-list-item-link {
			min-block-size: calc(var(--height-button) + var(--spacing-md) * 2);
			padding-block: var(--spacing-md);
		}
	}

	.data-list-item-link:hover,
	.data-list-item[data-clickable]:hover {
		background-color: var(--color-bg-hover);
	}

	.data-list-item-link:focus-visible {
		border-color: var(--color-focus);
	}

	.data-list-item[data-clickable] {
		box-sizing: border-box;
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		cursor: pointer;
	}

	.data-list-item[data-clickable]:focus-visible {
		border-color: var(--color-focus);
	}

	.data-list-item[data-active="true"] {
		background-color: var(--color-bg-secondary);
	}

	.data-list-property {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
		min-inline-size: 0;
	}

	.data-list-label {
		color: var(--color-text-secondary);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-truncate);
	}

	.data-list-value {
		display: flex;
		align-items: flex-start;
		gap: var(--spacing-xs);
		min-inline-size: 0;
		color: var(--color-text-primary);
	}

	.data-list-property[data-weight="normal"] .data-list-value {
		font-weight: var(--font-weight-normal);
	}

	.data-list-property[data-weight="medium"] .data-list-value {
		font-weight: var(--font-weight-medium);
	}

	.data-list-property[data-weight="semibold"] .data-list-value {
		font-weight: var(--font-weight-semibold);
	}

	.data-list-property[data-size="sm"] .data-list-value {
		font-size: var(--font-size-sm);
	}

	.data-list-property[data-size="md"] .data-list-value {
		font-size: var(--font-size-md);
	}

	.data-list-property[data-color="default"] .data-list-value {
		color: var(--color-text-secondary);
	}

	.data-list-property[data-color="info"] .data-list-value {
		color: var(--color-text-info);
	}

	.data-list-property[data-color="success"] .data-list-value {
		color: var(--color-text-success);
	}

	.data-list-property[data-color="warning"] .data-list-value {
		color: var(--color-text-warning);
	}

	.data-list-property[data-color="error"] .data-list-value {
		color: var(--color-text-error);
	}

	.data-list-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		block-size: 1lh;
		flex-shrink: 0;
		line-height: 1;
		color: currentColor;
	}

	.data-list-icon :global(svg) {
		display: block;
	}

	.data-list-text,
	.data-list-component,
	.data-list-link {
		min-inline-size: 0;
		overflow-wrap: anywhere;
	}

	.data-list-link {
		color: inherit;
		text-decoration: none;
	}
</style>
