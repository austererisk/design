<script lang="ts">
	import type { WebsiteConfig } from '../lib/types/configs.js';
	import {
		buildDetailSchema,
		buildPageSchema,
		buildSiteSchema,
		type SeoSchemaType,
	} from '../lib/helpers/buildSeoSchema.js';
	import { absolutePageUrl } from '../lib/helpers/absolutePageUrl.js';
	import {
		resolveSeoImageDimensions,
		resolveSeoImageUrl,
	} from '../lib/helpers/resolveSeoImageUrl.js';
	import {
		clampMetaDescription,
		ogTypeForSchema,
	} from '../lib/helpers/seoMeta.js';
	import type { ImageSource } from '../lib/types/configs.js';

	type Props = {
		title?: string | undefined;
		/** JSON-LD entity name when it should differ from `title` (e.g. "About" vs "About Austere Risk"). */
		schemaTitle?: string | undefined;
		description?: string | undefined;
		image?: ImageSource | undefined;
		imageWidth?: number | undefined;
		imageHeight?: number | undefined;
		imageAlt?: string | undefined;
		locale?: string | undefined;
		author?: string | undefined;
		config: WebsiteConfig;
		schemaType?: SeoSchemaType | undefined;
		/** JSON-LD `jobTitle` for Person pages (defaults to no job title). */
		schemaJobTitle?: string | undefined;
		/** Open Graph object type; defaults from `schemaType`. */
		ogType?: string | undefined;
		/** Overrides `$page.url.pathname` for prerendered dynamic routes. */
		pathname?: string | undefined;
	};

	const {
		title,
		schemaTitle,
		description,
		image,
		imageWidth,
		imageHeight,
		imageAlt,
		locale,
		author,
		config,
		schemaType,
		schemaJobTitle,
		ogType,
		pathname,
	}: Props = $props();

	const siteBase = $derived(config.site.canonical || config.site.url);
	const resolvedPathname = $derived(pathname?.trim() || undefined);
	const pageUrl = $derived(
		resolvedPathname !== undefined
			? absolutePageUrl(siteBase, resolvedPathname)
			: undefined,
	);

	const seo = $derived({
		title: title ? `${title} - ${config.site.title}` : config.site.title,
		description: clampMetaDescription(
			description || config.site.description,
		),
		image: resolveSeoImageUrl(siteBase, image, config.site.logo),
		url: pageUrl,
		canonical: pageUrl,
		author: author || config.company.name,
	});

	const resolvedOgType = $derived(ogType ?? ogTypeForSchema(schemaType));

	const ogImageDimensions = $derived.by(() => {
		if (imageWidth && imageHeight) {
			return { width: imageWidth, height: imageHeight };
		}
		const fromImage = resolveSeoImageDimensions(image, config.site.logo);
		if (fromImage.width && fromImage.height) return fromImage;
		if (!image && config.site.logoWidth && config.site.logoHeight) {
			return { width: config.site.logoWidth, height: config.site.logoHeight };
		}
		return fromImage;
	});

	const schema = $derived.by(() => {
		if (!schemaType) return undefined;

		if (schemaType === "site") {
			return buildSiteSchema(config);
		}

		const name = schemaTitle ?? title;
		if (!name || resolvedPathname === undefined) return undefined;

		const options = {
			config,
			pathname: resolvedPathname,
			title: name,
			description: seo.description,
			image,
			jobTitle: schemaJobTitle,
		};

		if (schemaType === "page") {
			return buildPageSchema(options);
		}

		return buildDetailSchema({ ...options, type: schemaType });
	});

	const jsonLdHtml = $derived(
		schema
			? // The `<\/script>` escape is load-bearing: unescaped, Svelte's parser ends
				// this script block at that literal. oxlint cannot see the HTML context.
				// oxlint-disable-next-line no-useless-escape
				`<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}<\/script>`
			: undefined,
	);

	const twitterSite = $derived(
		config.site.twitterHandle ?? config.site.title,
	);
	const ogLocale = $derived(locale ?? config.site.ogLocale);
</script>

<svelte:head>
	<title>{seo.title}</title>
	<meta name="description" content={seo.description} />
	<meta name="author" content={seo.author} />
	{#if seo.canonical}
		<link rel="canonical" href={seo.canonical} />
	{/if}

	<!-- Open Graph -->
	<meta property="og:title" content={seo.title} />
	<meta property="og:description" content={seo.description} />
	{#if seo.image}
		<meta property="og:image" content={seo.image} />
		<meta property="og:image:alt" content={imageAlt ?? seo.title} />
	{/if}
	{#if seo.image && ogImageDimensions.width && ogImageDimensions.height}
		<meta
			property="og:image:width"
			content={String(ogImageDimensions.width)}
		/>
		<meta
			property="og:image:height"
			content={String(ogImageDimensions.height)}
		/>
	{/if}
	{#if seo.url}
		<meta property="og:url" content={seo.url} />
	{/if}
	<meta property="og:type" content={resolvedOgType} />
	<meta property="og:site_name" content={config.site.title} />
	{#if ogLocale}
		<meta property="og:locale" content={ogLocale} />
	{/if}

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={seo.title} />
	<meta name="twitter:description" content={seo.description} />
	{#if seo.image}
		<meta name="twitter:image" content={seo.image} />
		<meta name="twitter:image:alt" content={imageAlt ?? seo.title} />
	{/if}
	{#if seo.url}
		<meta name="twitter:url" content={seo.url} />
	{/if}
	<meta name="twitter:site" content={twitterSite} />
	{#if config.site.twitterHandle}
		<meta name="twitter:creator" content={config.site.twitterHandle} />
	{/if}

	{#if jsonLdHtml}
		{@html jsonLdHtml}
	{/if}
</svelte:head>
