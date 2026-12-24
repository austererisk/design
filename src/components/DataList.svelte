<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import type { DataListItem } from "../lib/types/data-list.js";

	type Props = {
		items: DataListItem[];
	} & HTMLAttributes<HTMLUListElement>;

	const { items, ...restProps }: Props = $props();
</script>

<ul class="data-list" {...restProps}>
	{#each items as item (item.id)}
		<!-- Item click is a pointer convenience; links inside provide keyboard access. -->
		<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
		<li
			class="data-list-item"
			data-active={item.active ? "true" : undefined}
			data-clickable={item.onclick ? "" : undefined}
			onclick={(event) => item.onclick?.(event)}
		>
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
		</li>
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
	}

	.data-list-item {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-sm);
		padding: var(--spacing-sm) var(--spacing-md);
		min-inline-size: 0;
	}

	.data-list-item + .data-list-item {
		border-top: var(--border-default);
	}

	@media screen and (max-width: 768px) {
		.data-list-item {
			padding-block: var(--spacing-md);
		}
	}

	.data-list-item[data-clickable] {
		cursor: pointer;
	}

	.data-list-item[data-clickable]:hover {
		background-color: var(--color-bg-hover);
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
