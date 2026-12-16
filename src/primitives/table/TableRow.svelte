<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";

	type Props = {
		children?: Snippet | undefined;
		/** Row opens a record or navigates; adds hover fill and a pointer cursor. */
		hover?: boolean | undefined;
	} & HTMLAttributes<HTMLTableRowElement>;

	const { children, hover = false, ...restProps }: Props = $props();
</script>

<tr class="table-row" data-hover={hover || undefined} {...restProps}>
	{@render children?.()}
</tr>

<style>
	.table-row {
		border-bottom: var(--border-default);
		height: var(--height-row);
	}

	:global(thead) > .table-row {
		height: var(--height-table-head);
	}

	.table-row[data-active="true"] {
		background-color: var(--color-bg-secondary);
	}

	:global(tbody) > .table-row[data-hover] {
		cursor: pointer;
	}

	:global(tbody) > .table-row[data-hover]:hover {
		background-color: var(--color-bg-hover);
	}
</style>
