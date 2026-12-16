/** Shape of `static/search-index.json` consumed by the docs search dialog. */
export type SearchIndexItem = {
	id: string;
	title: string;
	description?: string | undefined;
	content: string;
	/** Breadcrumb label (chapter or lesson title). */
	parentTitle: string;
	/** In-site path, e.g. `/risk-management/iso-31000`. */
	href: string;
};

export type LessonLink = {
	title: string;
	href: string;
	newTab?: boolean | undefined;
	children?: LessonLink[] | undefined;
};
