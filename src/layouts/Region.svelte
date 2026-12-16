<script lang="ts">
	import type { Snippet } from "svelte";

	type Props = {
		region: string;
		tag?: string;
		has?: boolean;
		class?: string | undefined;
		children?: Snippet | undefined;
	};

	let {
		region,
		tag = "div",
		has = false,
		class: className,
		children,
	}: Props = $props();
</script>

<svelte:element
	this={tag}
	class={className}
	data-region={region}
	data-has={has ? "" : undefined}
>
	{@render children?.()}
</svelte:element>
