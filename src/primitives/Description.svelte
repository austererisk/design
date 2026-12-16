<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";

	type Props = {
		children: Snippet;
		/** bits-ui `Dialog.Description` (or other) attrs merged onto the text. */
		descriptionProps?: HTMLAttributes<HTMLSpanElement> | undefined;
	};

	const { children, descriptionProps }: Props = $props();
</script>

<span class="description h-stack-md" {...descriptionProps}>{@render children()}</span>

<style>
	.description {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-normal);
		color: var(--color-text-secondary);
	}
</style>
