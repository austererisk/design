<script lang="ts">
	type Props = {
		color: string;
		/** Rendered width and height in px. Keep it round (see DESIGN.md Avatars). */
		size?: number;
	};

	const { color, size = 20 }: Props = $props();
</script>

<div
	class="color-swatch"
	style="background-color: {color}; width: {size}px; height: {size}px;"
></div>

<style>
	.color-swatch {
		border-radius: 50%;
		border: var(--border-default);
		flex-shrink: 0;
	}
</style>
