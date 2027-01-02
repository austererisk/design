<script lang="ts">
	import CheckIcon from "@tabler/icons-svelte-runes/icons/check";
	import type { GridItem } from '../lib/types/content.js';
	import { isEnhancedImage } from '../lib/helpers/isEnhancedImage.js';
	import Card from "../primitives/card/Card.svelte";
	import MessageBlock from "../primitives/MessageBlock.svelte";
	import SectionHeader from "./SectionHeader.svelte";

	type Props = {
		objects: GridItem[];
		title?: string | undefined;
		description?: string | undefined;
		fallbackHref?: string | undefined;
		highPriority?: boolean | undefined;
	};

	const {
		objects,
		title,
		description,
		fallbackHref = "/",
		highPriority = false,
	}: Props = $props();

	const itemHeading = $derived(title ? "h3" : "h2");
</script>

<section class="grid-section v-stack-lg">
	{#if title}
		<SectionHeader {title} {description} />
	{/if}

	{#if objects.length === 0}
		<MessageBlock message="No items available." />
	{:else}
		<div class="grid-four-columns">
			{#each objects as object, index (object._meta.path || object.title)}
				{const href = $derived(object.externalUrl
					? object.externalUrl
					: object._meta.path
						? `/${object._meta.path}`
						: fallbackHref)}
				{const isPriority = $derived(highPriority && index === 0)}
				<Card span={1} contentPadding="0">
					<a
						{href}
						target={object.externalUrl ? "_blank" : "_self"}
						rel={object.externalUrl ? "noopener noreferrer" : undefined}
						class="grid-section-item"
					>
						{#if object.image}
							{const imageAlt = $derived(object.alt || object.title)}
							<div class="grid-section-item-media">
								{#if isEnhancedImage(object.image)}
									<enhanced:img
										src={object.image}
										alt={imageAlt}
										class="grid-section-item-image"
										loading={isPriority ? "eager" : "lazy"}
										fetchpriority={isPriority ? "high" : "low"}
										sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 240px"
									/>
								{:else}
									<img
										src={typeof object.image === "string" ? object.image : object.image.img.src}
										alt={imageAlt}
										class="grid-section-item-image"
										loading={isPriority ? "eager" : "lazy"}
										fetchpriority={isPriority ? "high" : "low"}
									/>
								{/if}
							</div>
						{/if}
						<div class="grid-section-item-content v-stack-sm">
							<svelte:element this={itemHeading} class="grid-section-item-title"
								>{object.title}</svelte:element
							>
							{#if object.description}
								<p class="grid-section-item-description">
									{object.description}
								</p>
							{/if}
							{#if object.tags}
								<div class="grid-section-item-tags">
									{#each object.tags as tag (tag)}
										<span class="grid-section-item-tag">#{tag}</span
										>
									{/each}
								</div>
							{/if}
							{#if object.features}
								<ul class="grid-section-item-features v-stack-xs">
									{#each object.features as feature (feature)}
										<li class="grid-section-item-feature">
											<span class="grid-section-item-feature-icon h-lh"><CheckIcon /></span>
											{feature}
										</li>
									{/each}
								</ul>
							{/if}
						</div>
					</a>
				</Card>
			{/each}
		</div>
	{/if}
</section>

<style>
	.grid-section {
		width: 100%;
		container-name: grid-section;
		container-type: inline-size;
	}

	.grid-four-columns {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: var(--spacing-md);
	}

	@container grid-section (max-width: 56rem) {
		.grid-four-columns {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@container grid-section (max-width: 30rem) {
		.grid-four-columns {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	.grid-four-columns > :global(.card) {
		grid-column: auto;
		width: 100%;
	}

	.grid-section-item {
		display: flex;
		flex-direction: column;
		height: 100%;
		text-decoration: none;
		color: var(--color-text-primary);
	}

	.grid-section-item:hover {
		background-color: var(--color-bg-hover);
	}

	/* The hover state has to read across the whole card, so the photo gets the
	   same background wash as the body instead of staying opaque. The wrapper
	   also clips the image to the card's top radius. */
	.grid-section-item-media {
		position: relative;
		overflow: hidden;
		border-radius: calc(var(--border-radius) - var(--border-width))
			calc(var(--border-radius) - var(--border-width)) 0 0;
	}

	.grid-section-item-media::after {
		content: "";
		position: absolute;
		inset: 0;
		background-color: var(--color-bg-hover);
		opacity: 0;
		pointer-events: none;
	}

	.grid-section-item:hover .grid-section-item-media::after,
	.grid-section-item:focus-visible .grid-section-item-media::after {
		opacity: 0.35;
	}

	.grid-section-item-content {
		padding: var(--spacing-md);
	}

	.grid-section-item-title {
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-semibold);
		margin: 0;
		color: var(--color-text-primary);
		line-height: var(--line-height-heading);
	}

	.grid-section-item-description {
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-normal);
		margin: 0;
		color: var(--color-text-secondary);
		line-height: var(--line-height-prose);
	}

	.grid-section-item-features {
		padding: var(--spacing-md) var(--spacing-xs) 0 var(--spacing-xs);
		margin: 0;
		list-style: none;
	}

	.grid-section-item-feature {
		display: flex;
		align-items: flex-start;
		gap: var(--spacing-sm);
		color: var(--color-text-secondary);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-normal);
	}

	.grid-section-item-tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--spacing-sm);
	}

	.grid-section-item-tag {
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-normal);
		padding: var(--spacing-xs) var(--spacing-sm);
		background-color: var(--color-bg-hover);
		border-radius: var(--border-radius);
		color: var(--color-text-primary);
		line-height: var(--line-height-truncate);
	}

	.grid-section-item-feature-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		height: 1lh;
		flex-shrink: 0;
	}

	:global(.grid-section-item-feature-icon > svg) {
		display: block;
		margin: 0;
	}

	.grid-section-item :global(picture) {
		display: block;
		width: 100%;
	}

	.grid-section-item-image {
		display: block;
		width: -webkit-fill-available;
		height: 150px;
		object-fit: cover;
	}

	@container grid-section (max-width: 30rem) {
		.grid-section-item-image {
			max-width: 100%;
		}
	}
</style>
