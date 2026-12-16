import type { WebsiteConfig } from '../types/configs.js';
import { absolutePageUrl } from "./absolutePageUrl";
import { resolveSeoImageUrl, type SeoImage } from "./resolveSeoImageUrl";

type DetailPageType = "Service" | "Product" | "Course" | "Person";

export type SeoSchemaType = "site" | "page" | DetailPageType;

type PageSchemaOptions = {
  config: WebsiteConfig;
  pathname: string;
  title: string;
  description?: string;
  image?: SeoImage;
};

type DetailSchemaOptions = PageSchemaOptions & {
  type: DetailPageType;
  /** Entity role, e.g. a consultant's roles. */
  jobTitle?: string | undefined;
};

function siteBase(config: WebsiteConfig): string {
  return config.site.canonical || config.site.url;
}

function organizationSchema(config: WebsiteConfig) {
  const base = siteBase(config);
  const sameAs = Object.values(config.company.social)
    .map((entry) => entry.href)
    .filter((href) => href.startsWith("http"));

  return {
    "@type": "Organization",
    name: config.company.name,
    url: absolutePageUrl(base, "/"),
    logo: resolveSeoImageUrl(base, config.site.logo),
    sameAs,
  };
}

function webPageSchema(options: PageSchemaOptions) {
  const base = siteBase(options.config);
  return {
    "@type": "WebPage",
    name: options.title,
    description: options.description,
    url: absolutePageUrl(base, options.pathname),
    isPartOf: {
      "@type": "WebSite",
      name: options.config.site.title,
      url: absolutePageUrl(base, "/"),
    },
  };
}

/** Organization schema for any page. */
export function buildSiteSchema(config: WebsiteConfig) {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(config)],
  };
}

/** Organization + WebPage for listing and static pages. */
export function buildPageSchema(options: PageSchemaOptions) {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(options.config), webPageSchema(options)],
  };
}

/** Organization + WebPage + typed entity for detail pages. */
export function buildDetailSchema(options: DetailSchemaOptions) {
  const base = siteBase(options.config);
  const image = resolveSeoImageUrl(base, options.image, options.config.site.logo);

  const entity = {
    "@type": options.type,
    name: options.title,
    description: options.description,
    url: absolutePageUrl(base, options.pathname),
    ...(image ? { image } : {}),
    ...(options.type === "Person"
      ? options.jobTitle
        ? { jobTitle: options.jobTitle }
        : {}
      : { provider: { "@type": "Organization", name: options.config.company.name } }),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(options.config), webPageSchema(options), entity],
  };
}
