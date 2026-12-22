<script lang="ts">
	import { sanitizeSvgMarkup } from "../safeSvg.js";

	type Props = {
		title: string;
		/** Config-provided SVG markup; sanitized before rendering. */
		icon?: string | undefined;
	};

	const { title, icon }: Props = $props();
	const safeIcon = $derived(sanitizeSvgMarkup(icon));
</script>

<div class="page-header">
	{#if safeIcon}
		<span class="page-header-icon">{@html safeIcon}</span>
	{:else if icon}
		<span class="page-header-icon">{icon}</span>
	{/if}
	<h1>{title}</h1>
</div>

<style>
	.page-header {
		display: flex;
		align-items: flex-start;
		gap: var(--spacing-md);
		border-bottom: var(--border-default);
		margin-bottom: var(--spacing-lg);
	}

	.page-header-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		height: 1lh;
		line-height: var(--line-height-heading);
		flex-shrink: 0;
		font-size: var(--font-size-4xl);
	}

	.page-header h1 {
		font-size: var(--font-size-4xl);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-heading);
		margin-bottom: var(--spacing-sm);
	}

	@media screen and (max-width: 768px) {
		.page-header-icon,
		.page-header h1 {
			font-size: var(--font-size-2xl);
		}
	}
</style>
