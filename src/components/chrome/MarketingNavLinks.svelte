<script lang="ts">
	import type { WebsiteConfig } from '../../lib/types/configs.js';

	type Props = {
		config: WebsiteConfig;
	};

	const { config }: Props = $props();
</script>

<div class="nav-links">
	{#each config.site.header.links as item (item.href)}
		<a href={item.href} class="nav-link">
			{item.label}
		</a>
	{/each}
</div>

<style>
	.nav-links {
		display: flex;
		gap: var(--spacing-sm);
	}

	.nav-link {
		text-decoration: none;
		color: var(--color-text-secondary);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-heading);
		font-size: var(--font-size-sm);
		&:hover {
			color: var(--color-text-primary);
		}
	}
</style>
