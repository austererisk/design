<script lang="ts">
	import type { Association } from '../../lib/types/configs.js';
	import { isEnhancedImage } from '../../lib/helpers/isEnhancedImage.js';

	const { text, logo, href, alt, width }: Association = $props();
</script>

{#if logo}
	<a {href} target="_blank" rel="noopener noreferrer" aria-label={alt} class="association">
		<span class="association-text">{text}</span>
		{#if isEnhancedImage(logo)}
			<enhanced:img
				style="max-width: {width}px"
				class="association-logo"
				src={logo}
				{alt}
				loading="lazy"
				decoding="async"
				sizes={`${width}px`}
			/>
		{:else}
			<img
				style="max-width: {width}px"
				class="association-logo"
				src={typeof logo === "string" ? logo : logo.img.src}
				{alt}
				loading="lazy"
				decoding="async"
			/>
		{/if}
	</a>
{/if}

<style>
	.association {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
		text-decoration: none;
	}

	.association-text {
		display: inline-block;
		white-space: nowrap;
		color: var(--color-text-secondary);
		font-size: var(--font-size-sm);
	}

	.association :global(picture) {
		display: block;
	}

	.association-logo {
		width: 100%;
		height: auto;
	}

	@media screen and (max-width: 768px) {
		.association {
			flex: 0 1 calc(50% - var(--spacing-sm));
			max-width: calc(50% - var(--spacing-sm));
			min-width: 0;
		}

		.association-text {
			overflow: hidden;
			text-overflow: ellipsis;
			max-width: 100%;
			min-width: 0;
		}
	}
</style>
