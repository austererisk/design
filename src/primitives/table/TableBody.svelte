<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";

	type Props = {
		children?: Snippet | undefined;
	} & HTMLAttributes<HTMLTableSectionElement>;

	const { children, ...restProps }: Props = $props();
</script>

<tbody {...restProps}>
	{@render children?.()}
</tbody>
