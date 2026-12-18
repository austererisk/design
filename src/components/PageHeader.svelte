<script lang="ts">
	import type { ImageSource } from '../lib/types/configs.js';
	import { isEnhancedImage } from '../lib/helpers/isEnhancedImage.js';

	type PageHeaderProps = {
		title: string;
		description?: string | undefined;
		image?: ImageSource | undefined;
		color?: string | undefined;
	};
	const {
		title,
		description,
		image,
		color = "var(--color-primary)",
	}: PageHeaderProps = $props();
</script>

<div
	class={["page-header", "no-print"]}
	style:border-left-color={color}
>
	<h1 class="page-header-title">{title}</h1>
	{#if description}
		<p class="page-header-description">{description}</p>
	{/if}
</div>

{#if image}
	<div class={["page-header-media", "no-print"]}>
		{#if isEnhancedImage(image)}
			<enhanced:img
				class="page-header-image"
				src={image}
				alt={title}
				sizes="(max-width: 1024px) 100vw, 1080px"
			/>
		{:else}
			<img
				class="page-header-image"
				src={typeof image === "string" ? image : image.img.src}
				alt={title}
			/>
		{/if}
	</div>
{/if}

<style>
	.page-header {
		display: flex;
		flex-direction: column;
		/* Same title-to-description gap as SectionHeader at every width. */
		gap: var(--spacing-sm);
		padding-left: var(--spacing-md);
		border-left: var(--spacing-sm) solid;
	}

	.page-header-title {
		margin: 0;
		line-height: var(--line-height-heading);
		font-size: var(--font-size-4xl);
		font-weight: var(--font-weight-semibold);
		color: var(--color-text-primary);
		@media screen and (max-width: 768px) {
			font-size: var(--font-size-3xl);
		}
	}

	.page-header-description {
		line-height: var(--line-height-heading);
		color: var(--color-text-secondary);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-normal);
		margin: 0;
	}

	.page-header-media {
		min-width: 0;
		margin: 0;
	}

	.page-header-media :global(picture) {
		display: block;
		width: 100%;
	}

	.page-header-image {
		display: block;
		width: 100%;
		height: auto;
	}
</style>
