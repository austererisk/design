import type { ImageSource } from "./configs";
/** In-page / table-of-contents heading: markdown (`text`, optional nested `children`) or Trilium HTML (`title`, flat list). */
export type Heading = {
	/** Heading level: `1` for `h1`, `2` for `h2`, etc. */
	level: number;
	/** Stable fragment id (`kebabCase` of title/text; disambiguated when repeated in one page). */
	id: string;
	/** Markdown-derived label (nested TOC from `getMarkdownHeadings`). */
	text?: string | undefined;
	title?: string | undefined;
	children?: Heading[] | undefined;
};
/** Exactly six short labels for GridSection cards. Independent of document headings / TOC. */
export type Features = [string, string, string, string, string, string];
/** Card shape rendered by `GridSection` for listing pages. */
export type GridItem = {
	title: string;
	description?: string | undefined;
	image?: ImageSource | undefined;
	alt?: string | undefined;
	externalUrl?: string | undefined;
	features?: Features | undefined;
	tags?: string[] | undefined;
	_meta: {
		path: string;
	};
};
/** Structural topic view used by docs components; consuming apps supply the full Topic type. */
export type TopicView = {
	title: string;
	updated: string;
	description?: string | undefined;
	headings?: Heading[] | undefined;
	content?: string | undefined;
	references?: { title: string; url: string }[] | undefined;
};
