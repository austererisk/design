<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";

	type Props = {
		color: string;
		/** Rendered width and height in px. */
		size?: number;
	} & Omit<HTMLAttributes<HTMLDivElement>, "color">;

	const { color, size = 20, ...rest }: Props = $props();
</script>

<div
	class="color-swatch"
	style="background-color: {color}; width: {size}px; height: {size}px;"
	{...rest}
></div>

<style>
	.color-swatch {
		border-radius: 50%;
		border: var(--border-default);
		flex-shrink: 0;
	}
</style>
