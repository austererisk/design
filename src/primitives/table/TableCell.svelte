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
		 * Take remaining table width. Prefer setting `grow` on the matching
		 * `TableHeader` so the whole column sizes together.
		 */
		grow?: boolean | undefined;
		align?: "start" | "center" | "end" | undefined;
		children?: Snippet | undefined;
		colspan?: number | undefined;
	} & Omit<HTMLAttributes<HTMLTableCellElement>, "align">;

	const {
		children,
		width,
		grow = false,
		align,
		colspan,
		...restProps
	}: Props = $props();
</script>

<td
	{...restProps}
	style:min-width={width != null ? `${width}px` : undefined}
	style:text-align={align}
	{colspan}
	data-grow={grow || undefined}
>
	{@render children?.()}
</td>

<style>
	td {
		padding: var(--table-cell-padding);
		vertical-align: middle;
		/* Shrink-wrap by default so Actions / icons stay narrow. */
		width: 1%;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		display: table-cell;
		font-size: var(--font-size-md);

		&:global(:has(> input)),
		&:global(:has(> textarea)),
		&:global(:has([data-select-trigger])) {
			padding: 0;
			height: var(--height-row);
		}

		/* Compact controls stay content-sized. */
		&:global(:has(> input[type="number"])),
		&:global(:has(> input[type="color"])),
		&:global(:has(> input[type="checkbox"])) {
			width: 1%;
			max-width: 6.5rem;
		}

		/*
		 * Fluid columns: explicit grow, or text-like cell fields
		 * (not number/color/checkbox). Avoids last-child { width: 100% }
		 * crushing middle columns when Quantity/Unit follow Name.
		 * `data-grow` last so it wins over input auto-grow and leftover
		 * width can be shared (e.g. centered Created at).
		 */
		&:global(
			:has(
				> input:not([type="number"]):not([type="color"]):not(
						[type="checkbox"]
					)
			)
		),
		&:global(:has(> textarea)) {
			width: auto;
			min-width: 10rem;
			max-width: none;
		}

		&[data-grow] {
			width: 100%;
			min-width: 10rem;
			max-width: none;
		}
	}
</style>
