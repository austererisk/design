<script lang="ts">
	import type { CTA, ImageSource, WebsiteConfig } from '../../lib/types/configs.js';
	import type { SeoSchemaType } from '../../lib/helpers/buildSeoSchema.js';
	import CallToAction from "../CallToAction.svelte";
	import PageHeader from "../PageHeader.svelte";
	import SeoHeader from "../SEOHeader.svelte";

	type Props = {
		config: WebsiteConfig;
		title: string;
		description?: string | undefined;
		image?: ImageSource | undefined;
		/** Compiled HTML for the body. */
		content?: string | undefined;
		cta: CTA;
		/**
		 * Adds page-level title, description, canonical, image and JSON-LD.
		 * Omit to keep the site defaults (legacy marketing pages).
		 */
		seo?:
			| {
					pathname?: string | undefined;
					schemaType?: SeoSchemaType | undefined;
			  }
			| undefined;
	};

	const {
		config,
		title,
		description,
		image,
		content = "",
		cta,
		seo,
	}: Props = $props();
</script>

{#if seo}
	<SeoHeader
		{config}
		{title}
		{description}
		{image}
		pathname={seo.pathname}
		schemaType={seo.schemaType}
	/>
{:else}
	<SeoHeader {config} />
{/if}
<PageHeader {title} {description} {image} />
<!-- Body HTML is compiled from repository-authored markdown at build time, never user input. -->
<div class="prose">
	{@html content}
</div>
<CallToAction {cta} />
