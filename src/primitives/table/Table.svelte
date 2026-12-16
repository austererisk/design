<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";

	type Props = {
		children?: Snippet | undefined;
		/**
		 * Outline around the table. Default on: tables that sit in padded
		 * content need a border. Pass `false` only for full-width tables
		 * (edge-to-edge collection lists).
		 */
		border?: boolean | undefined;
	} & HTMLAttributes<HTMLTableElement>;

	const { children, border = true, ...restProps }: Props = $props();
</script>

<table
	{...restProps}
	data-border={border}
	class="child-span-12"
>
	{@render children?.()}
</table>

<style>
	table {
		width: 100%;
		border-collapse: collapse;
		table-layout: auto;
		border: none;
		border-spacing: 0;
	}

	table[data-border="true"] {
		border: var(--border-default);
	}
</style>
