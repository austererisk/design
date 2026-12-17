<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";

	type Props = {
		/**
		 * Optional minimum width in px (floor only — does not cap growth).
		 * Prefer omitting this; columns shrink to content by default.
		 */
		width?: number | undefined;
		/**
		 * Take remaining table width. Use on the primary text column (e.g. Name).
		 * Cells with text-like inputs also grow automatically.
		 */
		grow?: boolean | undefined;
		align?: "start" | "center" | "end" | undefined;
		children?: Snippet | undefined;
	} & Omit<HTMLAttributes<HTMLTableCellElement>, "align">;

	const {
		children,
		width,
		grow = false,
		align = "start",
		...restProps
	}: Props = $props();
</script>

<th
	{...restProps}
	style:min-width={width != null ? `${width}px` : undefined}
	style:text-align={align}
	data-grow={grow || undefined}
>
	{@render children?.()}
</th>

<style>
	th {
		padding: var(--table-cell-padding);
		font-weight: var(--font-weight-medium);
		font-size: var(--font-size-md);
		color: var(--color-text-secondary);
		/* Shrink-wrap compact columns (Actions, icons, short fields). */
		width: 1%;
		white-space: nowrap;
	}

	th[data-grow] {
		width: 100%;
		min-width: 10rem;
	}
</style>
