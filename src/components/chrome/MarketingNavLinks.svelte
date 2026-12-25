<script lang="ts">
	import type { WebsiteConfig } from '../../lib/types/configs.js';
	import { isActive } from '../../lib/helpers/isActive.js';

	type Props = {
		config: WebsiteConfig;
		currentPath?: string | undefined;
	};

	const { config, currentPath = "" }: Props = $props();
</script>

<div class="nav-links">
	{#each config.site.header.links as item (item.href)}
		{const active = $derived(isActive(item.href, currentPath))}
		<a
			href={item.href}
			class="nav-link"
			data-active={active || undefined}
			aria-current={active ? "page" : undefined}
		>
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
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		font-weight: var(--font-weight-medium);
		line-height: var(--line-height-heading);
		font-size: var(--font-size-md);
		&:hover {
			color: var(--color-text-primary);
		}
		&:focus-visible {
			border-color: var(--color-focus);
		}
	}

	.nav-link[data-active] {
		text-decoration: underline;
		color: var(--color-text-primary);
		text-decoration-thickness: 1.5px;
		text-underline-offset: 4px;
	}
</style>
