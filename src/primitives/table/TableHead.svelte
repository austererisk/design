<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";

	type Props = {
		children?: Snippet | undefined;
		/** Pin header row inside a vertical scroll region. */
		sticky?: boolean | undefined;
	} & HTMLAttributes<HTMLTableSectionElement>;

	const { children, sticky = false, ...restProps }: Props = $props();
</script>

<thead data-sticky={sticky || undefined} {...restProps}>
	{@render children?.()}
</thead>

<style>
	thead[data-sticky] {
		position: sticky;
		top: 0;
		z-index: var(--z-index-raised);
		background-color: var(--color-bg-primary);
		border-bottom: var(--border-default);
	}
</style>
