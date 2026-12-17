<script lang="ts">
	import type { UnpluginIcon } from '../lib/types/ui.js';

	type MetaDataItem = {
		icon?: UnpluginIcon | undefined;
		label: string;
		value: string | undefined;
		iconColor?: string | undefined;
		href?: string | undefined;
	};

	export type MetaDataList = MetaDataItem[];

	type Props = {
		items: MetaDataList;
	};

	const { items }: Props = $props();

	function isHtml(str: string): boolean {
		return /<[^>]*>/.test(str);
	}
</script>

<div class="metadata-table">
	{#each items as item, index (`${item.label}-${index}`)}
		{#if item.value !== undefined}
			<div class="metadata-table-item">
				<div class="metadata-table-label">
					{#if item.icon}
						{@const Icon = item.icon}
						<span class="metadata-table-icon h-lh"><Icon /></span>
					{/if}
					{item.label}
				</div>
				<div class="metadata-table-value">
					{#if isHtml(item.value)}
						{@html item.value}
					{:else if item.href}
						<a href={item.href}>{item.value}</a>
					{:else}
						{item.value}
					{/if}
				</div>
			</div>
		{/if}
	{/each}
</div>

<style>
	.metadata-table {
		display: grid;
		grid-template-columns: max-content 1fr;
		row-gap: var(--spacing-md);
		column-gap: var(--spacing-sm);
		align-items: start;
		@media (max-width: 768px) {
			display: flex;
			flex-direction: column;
			gap: var(--spacing-xl);
		}
	}
	.metadata-table-item {
		display: contents;
		@media (max-width: 768px) {
			display: flex;
			flex-direction: column;
			gap: 0;
		}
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
		@media (max-width: 768px) {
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
		min-width: 0;
		line-height: var(--line-height-truncate);
		overflow-wrap: anywhere;
		word-break: break-word;
	}
	.metadata-table-value :global(a),
	.metadata-table-value :global(code) {
		overflow-wrap: anywhere;
		word-break: break-word;
	}
</style>
