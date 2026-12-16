import type { DeliveryMode } from '../constants/delivery.js';
import { deliveryModes } from '../constants/delivery.js';
import type { Picture } from './imagetools.js';
import type { CTA, ImageSource } from "./configs";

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

export type MultipleChoiceQuestion = {
	type: "multiple-choice";
	question: string;
	options: string[];
	/** Index into `options` for the correct answer. */
	correct: number;

	/** A #reference to the section of the content that the question is about. */
	reference?: string | undefined;
};

export type TrueFalseQuestion = {
	type: "true-false";
	question: string;
	answer: boolean;
	/** A #reference to the section of the content that the question is about. */
	reference?: string | undefined;
};

export type Question = MultipleChoiceQuestion | TrueFalseQuestion;

export type Reference = {
	title: string;
	url: string;
};

export type Slide = {
	title: string;
	image?: string | undefined;
	/** Markdown body (lists, paragraphs, blockquotes, nested bullets, etc.). */
	content: string;
	/**
	 * Image + content layout. `horizontal` (default): content left, image right.
	 * `vertical`: content above, image below.
	 */
	orientation?: "horizontal" | "vertical" | undefined;
};

export type Topic = {
	title: string;
	path: string;
	updated: string;
	headings?: Heading[] | undefined;
	questions?: Question[] | undefined;
	videos?: string[] | undefined;
	content?: string | undefined;
	slides?: Slide[] | undefined;
	references?: Reference[] | undefined;
	equipment?: EquipmentList | undefined;
};

export type EquipmentItem = {
	name: string;
	notes?: string | undefined;
};

export type EquipmentList = {
	item: EquipmentItem;
	quantity: number;
}[];

export type Lesson = {
  title: string;
  path: string;
  updated: string;

  content?: string | undefined;
  headings?: Heading[] | undefined;
  topics: Topic[];
};

export type Accreditation = {
  description: string;
  logo: string;
  url: string;
};

export type Course = {
  title: string;
  path: string;
  updated: string;
  /** Card and meta blurb. 72–98 characters for GridSection consistency. */
  description?: string | undefined;
  image?: Picture | undefined;
  published?: boolean | undefined;
  content?: string | undefined;
  headings?: Heading[] | undefined;
  features?: Features | undefined;
  lessons: Lesson[];
  appendix?: Appendix | undefined;
  visibility: "public" | "private";
  notes?: string[] | undefined;
  delivery?: CourseDeliveryMethod[] | undefined;
  accreditations?: Accreditation[] | undefined;
  /** Compiled from topic equipment lists when the course is transformed. */
  equipment?: EquipmentList | undefined;
  /** Logos for the presentation slides. */
  logos?: string[] | undefined;
  /** Overrides the site default CTA on the course page. */
  cta?: CTA | undefined;
};

export type Page = {
  image?: Picture | undefined;
  path: string;
  title: string;
  updated: string;
  headings?: Heading[] | undefined;
  content?: string | undefined;
};

/** Affiliate / strategies posts (e.g. extracash-info). Uses `Page` shape plus listing fields. */
export type Post = Page & {
  description: string;
  referral: string;
  published: boolean;
  date?: string | undefined;
  color?: string | undefined;
  tags?: string[] | undefined;
  favorite?: boolean | undefined;
};

/** Marketing / about pages (e.g. exrmed-org about). */
export type AboutPage = Page & {
  description: string;
  published: boolean;
  date?: string | undefined;
};

/** Field / NGO operation write-ups (e.g. exrmed-org). */
export type Operation = Page & {
  description: string;
  published?: boolean | undefined;
  date?: string | undefined;
  country: string;
  region: string;
  status: string;
  category: string[];
  media?: string[] | undefined;
};

/** People / team bios. */
export type TeamMember = {
  path: string;
  title: string;
  updated: string;
  roles: string[];
  image?: Picture | undefined;
  linkedin?: string | undefined;
  published?: boolean | undefined;
  content?: string | undefined;
  headings?: Heading[] | undefined;
};

/** Legal / docs pages. */
export type DocPage = {
  path: string;
  title: string;
  description: string;
  updated: string;
  published?: boolean | undefined;
  content?: string | undefined;
  headings?: Heading[] | undefined;
};

export type Template = {
  title: string;
  description: string;
  updated: string;
  content?: string | undefined;
};

export type Appendix = {
  checklists?: CheckList[] | undefined;
  templates?: Template[] | undefined;
};

export type ChecklistItem = {
  label: string;
  description?: string | undefined;
  quantity?: number | string | undefined;
  uom?: string | undefined;
};
export type CheckListGroup = {
  title: string;
  description: string;
  items: ChecklistItem[];
};

export type CheckList = {
  groups: CheckListGroup[];
};

export type Service = {
  path: string;
  title: string;
  /** Card and meta blurb. 72–98 characters for GridSection consistency. */
  description: string;
  features: Features;
  published: boolean;
  image: Picture;
  date: string;
  content?: string | undefined;
  /** Overrides the site default CTA on the service page. */
  cta?: CTA | undefined;
};

export type Article = {
  path: string;
  title: string;
  /** Card and meta blurb. 72–98 characters for GridSection consistency. */
  description: string;
  author: Consultant;
  published: boolean;
  image: Picture;
  date: string;
  content?: string | undefined;
  /** Overrides the site default CTA on the sector page. */
  cta?: CTA | undefined;
};

export type Sector = {
  path: string;
  title: string;
  /** Card and meta blurb. 72–98 characters for GridSection consistency. */
  description: string;
  features: Features;
  published: boolean;
  image: Picture;
  date: string;
  content?: string | undefined;
  /** Overrides the site default CTA on the sector page. */
  cta?: CTA | undefined;
};

export type Product = {
  path: string;
  title: string;
  /** Card and meta blurb. 72–98 characters for GridSection consistency. */
  description: string;
  features: Features;
  published: boolean;
  image: Picture;
  date: string;
  content?: string | undefined;
  /** Overrides the site default CTA on the product page. */
  cta?: CTA | undefined;
};

export type Consultant = {
  path: string;
  name: string;
  roles: string[];
  image?: Picture | undefined;
  email: string;
  linkedin: string;
  location: string;
  summary: string;
  experience: string[];
  qualifications: string[];
  content?: string | undefined;
  licences: string[];
  skills: string[];
  published?: boolean | undefined;
};

export type CourseDeliveryMethod = (typeof deliveryModes)[DeliveryMode];
