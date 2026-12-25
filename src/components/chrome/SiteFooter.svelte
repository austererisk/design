<script lang="ts">
	import { compact } from "es-toolkit";
	import Association from "./Association.svelte";
	import type { WebsiteConfig } from '../../lib/types/configs.js';
	import ButtonAction from "../../primitives/buttons/ButtonAction.svelte";
	import ThemeToggleAction from "./ThemeToggleAction.svelte";
	import { sanitizeSvgMarkup } from "../safeSvg.js";

	type Props = {
		config: WebsiteConfig;
	};

	const { config }: Props = $props();

	const footerLinks = $derived([
		...config.site.footer.links,
		...(config.company.links ?? []),
	]);
</script>

<footer class="no-print">
	<div class="footer-inner container">
		<div class="footer-left">
			<div class="footer-legal">
				<span class="footer-legal-text"
					>© {new Date().getFullYear()} {config.company.name}</span
				>
				{#if config.company.abn}
					<span class="footer-legal-text"
						>ABN {config.company.abn}</span
					>
				{/if}
			</div>
		</div>

		<div class="footer-links">
			{#each footerLinks as item (item.href)}
				<a href={item.href} aria-label={item.label}>{item.label}</a>
			{/each}
		</div>

		{#if config.site.footer?.associations}
			<div class="footer-associations">
				{#each config.site.footer.associations as item (item.href)}
					<Association {...item} />
				{/each}
			</div>
		{/if}

		<div class="footer-icons">
			<ThemeToggleAction />
			{#each compact(Object.values(config.company.social)) as item (item.href)}
				<ButtonAction
					variant="transparent"
					href={item.href}
					target={item.href.startsWith("http") ? "_blank" : "_self"}
					label={item.label}
					svg={sanitizeSvgMarkup(item.icon)}
				/>
			{/each}
		</div>
	</div>
</footer>

<style>
	footer {
		width: 100%;
		flex: 0;
		padding: var(--spacing-lg) 0;
		color: var(--color-text-secondary);
		background-color: var(--color-bg-secondary);
		font-size: var(--font-size-sm);
		/* Inline padding already comes from the `.container` gutter; adding it
		   here again double-inset the footer relative to the page content. */
	}

	.footer-inner {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;

		@media screen and (max-width: 768px) {
			flex-wrap: wrap;
			column-gap: var(--spacing-md);
			row-gap: var(--spacing-md);
		}
	}

	.footer-left {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
		flex-shrink: 0;
	}

	.footer-legal {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
	}

	.footer-legal-text {
		font-size: var(--font-size-sm);
	}

	.footer-links {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
	}
	.footer-links a {
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		color: var(--color-text-secondary);
		text-decoration: none;
		white-space: nowrap;
		&:focus-visible {
			border-color: var(--color-focus);
		}
	}

	.footer-associations {
		display: flex;
		flex-wrap: wrap;
		gap: var(--spacing-lg);

		@media screen and (max-width: 768px) {
			flex: 1 1 auto;
			min-width: 0;
			gap: var(--spacing-md);
		}
	}

	/* On mobile the associations sit beside the icon cluster, so each one sizes
	   to its own logo instead of taking half the footer width. */
	.footer-associations :global(.association) {
		@media screen and (max-width: 768px) {
			flex: 0 1 auto;
			max-width: 100%;
		}
	}

	.footer-icons {
		display: flex;
		gap: var(--spacing-sm);
		align-items: flex-end;

		/* Wraps onto its own right-aligned line when the associations need the
		   full width (for example ExRMed's two accreditations). */
		@media screen and (max-width: 768px) {
			align-self: flex-end;
			margin-left: auto;
		}
	}
</style>
