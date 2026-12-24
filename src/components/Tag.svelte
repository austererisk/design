<script lang="ts">
	const DEFAULT_COLOR = "var(--color-bg-hover)";

	type Props = {
		color?: string;
		label: string;
	};

	const { color = DEFAULT_COLOR, label }: Props = $props();

	/** Default wash stays secondary text. A passed color colors the label too. */
	const textColor = $derived(
		color === DEFAULT_COLOR ? "var(--color-text-secondary)" : color,
	);
</script>

<div
	class="tag"
	style={`background-color: color-mix(in srgb, ${color}, transparent 75%); color: ${textColor}`}
>
	<span class="tag-text">{label}</span>
</div>

<style>
	.tag {
		border-radius: var(--border-radius);
		padding: var(--spacing-xs) var(--spacing-sm);
		display: flex;
		align-items: center;
		gap: var(--spacing-xs);
		width: fit-content;
	}

	.tag-text {
		font-size: var(--font-size-sm);
		line-height: 1;
		text-wrap: nowrap;
	}
</style>
