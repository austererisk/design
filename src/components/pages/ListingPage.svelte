<script lang="ts">
	import type { CTA, WebsiteConfig } from '../../lib/types/configs.js';
	import type { GridItem } from '../../lib/types/content.js';
	import type { SeoSchemaType } from '../../lib/helpers/buildSeoSchema.js';
	import CallToAction from "../CallToAction.svelte";
	import GridSection from "../GridSection.svelte";
	import PageHeader from "../PageHeader.svelte";
	import SeoHeader from "../SEOHeader.svelte";

	type Props = {
		config: WebsiteConfig;
		content?:
			| {
					title: string;
					description?: string | undefined;
					objects: GridItem[];
			  }
			| undefined;
		cta: CTA;
		/**
		 * Adds page-level title, description, canonical and JSON-LD.
		 * Omit to keep the site defaults (legacy marketing pages).
		 */
		seo?:
			| {
					pathname?: string | undefined;
					schemaType?: SeoSchemaType | undefined;
			  }
			| undefined;
	};

	const { config, content, cta, seo }: Props = $props();
</script>

{#if seo}
	<SeoHeader
		{config}
		title={content?.title}
		description={content?.description}
		pathname={seo.pathname}
		schemaType={seo.schemaType}
	/>
{:else}
	<SeoHeader {config} />
{/if}
{#if content}
	<PageHeader title={content.title} description={content.description} />
	<GridSection objects={content.objects} />
{/if}
<CallToAction {cta} />
