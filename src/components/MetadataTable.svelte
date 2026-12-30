<script lang="ts">
	import type { SeverityTypes, UnpluginIcon } from '../lib/types/ui.js';

	export type MetaDataValue = {
		value: string | undefined;
		href?: string | undefined;
		severity?: SeverityTypes | undefined;
	};

	type MetaDataItem = {
		icon?: UnpluginIcon | undefined;
		label: string;
		value?: string | undefined;
		values?: MetaDataValue[] | undefined;
		severity?: SeverityTypes | undefined;
		iconColor?: string | undefined;
		href?: string | undefined;
	};

	export type MetaDataList = MetaDataItem[];

	type Props = {
		items: MetaDataList;
	};

	const { items }: Props = $props();

	function itemValues(item: MetaDataItem): MetaDataValue[] {
		if (item.values) return item.values;
		if (item.value === undefined) return [];
		return [{ value: item.value, href: item.href, severity: item.severity }];
	}

	const normalizedItems = $derived(
		items.map((item) => ({ item, values: itemValues(item) }))
	);
</script>

<div class="metadata-table">
	<div class="metadata-table-layout">
		{#each normalizedItems as { item, values }, index (`${item.label}-${index}`)}
			{#if values.length > 0}
				<div class="metadata-table-item">
					<div class="metadata-table-label">
						{#if item.icon}
							{const Icon = $derived(item.icon)}
							<span class="metadata-table-icon h-lh"><Icon /></span>
						{/if}
						{item.label}
					</div>
					<div class="metadata-table-value">
						{#each values as entry, valueIndex (`${entry.value}-${valueIndex}`)}
							<span class="metadata-table-value-entry" data-severity={entry.severity}>
								{#if entry.href}
									<a href={entry.href}>{entry.value}</a>
								{:else}
									{entry.value}
								{/if}
							</span>
						{/each}
					</div>
				</div>
			{/if}
		{/each}
	</div>
</div>

<style>
	.metadata-table {
		width: 100%;
		container-name: metadata-table;
		container-type: inline-size;
	}
	.metadata-table-layout {
		display: grid;
		grid-template-columns: max-content minmax(0, 1fr);
		row-gap: var(--spacing-md);
		column-gap: var(--spacing-sm);
		align-items: start;
	}
	.metadata-table-item {
		display: contents;
	}
	.metadata-table-label {
		font-weight: var(--font-weight-medium);
		display: flex;
		flex-direction: row;
		align-items: flex-start;
		gap: var(--spacing-sm);
		max-width: 250px;
		text-overflow: ellipsis;
		overflow: hidden;
		white-space: nowrap;
		color: var(--color-text-secondary);
		line-height: var(--line-height-truncate);
		padding-right: var(--spacing-sm);
	}
	@container metadata-table (max-width: 30rem) {
		.metadata-table-layout {
			display: flex;
			flex-direction: column;
			gap: var(--spacing-xl);
		}
		.metadata-table-item {
			display: flex;
			flex-direction: column;
			gap: 0;
		}
		.metadata-table-label {
			max-width: none;
			white-space: normal;
			padding-right: 0;
			margin-bottom: 0;
		}
	}
	.metadata-table-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		height: 1lh;
		flex-shrink: 0;
		line-height: 1;
	}

	.metadata-table-icon :global(svg) {
		display: block;
	}

	.metadata-table-value {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
		min-width: 0;
		line-height: var(--line-height-truncate);
		overflow-wrap: anywhere;
		word-break: break-word;
	}
	.metadata-table-value-entry[data-severity="default"] {
		color: var(--color-text-secondary);
	}
	.metadata-table-value-entry[data-severity="info"] {
		color: var(--color-text-info);
	}
	.metadata-table-value-entry[data-severity="success"] {
		color: var(--color-text-success);
	}
	.metadata-table-value-entry[data-severity="warning"] {
		color: var(--color-text-warning);
	}
	.metadata-table-value-entry[data-severity="error"] {
		color: var(--color-text-error);
	}
	.metadata-table-value :global(a),
	.metadata-table-value :global(code) {
		overflow-wrap: anywhere;
		word-break: break-word;
	}
</style>
