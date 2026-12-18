<script lang="ts">
	import type { Snippet } from "svelte";

	type Props = {
		region: string;
		tag?: string;
		has?: boolean;
		class?: string | undefined;
		id?: string | undefined;
		label?: string | undefined;
		open?: boolean | undefined;
		children?: Snippet | undefined;
	};

	let {
		region,
		tag = "div",
		has = false,
		class: className,
		id,
		label,
		open = false,
		children,
	}: Props = $props();
</script>

<svelte:element
	this={tag}
	class={className}
	id={id}
	aria-label={label}
	data-region={region}
	data-has={has ? "" : undefined}
	data-open={open || undefined}
>
	{@render children?.()}
</svelte:element>
