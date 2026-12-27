<script lang="ts">
	type Props = {
		title: string;
		description: string;
		image?: string | undefined;
	};
	const { title, description, image }: Props = $props();
</script>

<div class="page-hero">
	<div class="page-hero-layout">
		<div class="page-hero-content">
			<h1>{title}</h1>
			<p class="page-hero-description">{description}</p>
		</div>
		{#if image}
			<img class="page-header-image" src={image} alt={title} />
		{/if}
	</div>
</div>

<style>
	.page-hero {
		width: 100%;
		container-name: page-hero;
		container-type: inline-size;
	}

	.page-hero-layout {
		display: flex;
		gap: var(--spacing-xl);
	}

	.page-hero-content {
		display: flex;
		flex: 1 1 auto;
		flex-direction: column;
		gap: var(--spacing-xs);
		justify-content: center;
		min-width: 0;
	}

	.page-hero h1 {
		margin: 0;
		line-height: var(--line-height-heading);
		font-size: var(--font-size-2xl);
		font-weight: var(--font-weight-semibold);
		color: var(--color-primary);
	}

	.page-hero-description {
		color: var(--color-text-secondary);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-normal);
		line-height: var(--line-height-prose);
		margin: 0;
	}

	.page-header-image {
		object-fit: cover;
		object-position: center;
		height: auto;
		max-width: 250px;
		width: 100%;
	}

	@container page-hero (max-width: 30rem) {
		.page-hero-layout {
			flex-direction: column;
		}

		.page-header-image {
			max-width: 100%;
		}
	}
</style>
