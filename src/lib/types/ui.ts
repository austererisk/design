import type { Component, Snippet } from "svelte";
import { THEME_OPTIONS } from '../constants/ui.js';

export { THEME_OPTIONS };

export type ButtonVariant =
	| "default"
	| "transparent"
	| "text"
	| "primary";

export type SeverityTypes =
	| "default"
	| "info"
	| "error"
	| "warning"
	| "success";

export type AlertVariant = SeverityTypes | "confirmation";

export type NavLinkProps = {
  active?: boolean | undefined;
  /** Current pathname for auto-active links (apps pass `page.url.pathname`). */
  currentPath?: string | undefined;
  label: string;
  icon?: UnpluginIcon | undefined;
  target?: string | undefined;
  rel?: string | undefined;
  child?: boolean | undefined;
  /** Tree indentation depth for navigation trees. */
  depth?: number | undefined;
  /** Expanded state for an icon that rotates, such as a tree chevron. */
  expanded?: boolean | undefined;
  children?: Snippet | undefined;
  avatar?: Snippet | undefined;
  tags?:
    | {
        label: string;
        color: string;
      }[]
    | undefined;
} & (
  | {
      href: string;
      onclick?: (event: MouseEvent) => void;
    }
  | { href?: undefined; onclick: (event: MouseEvent) => void }
);

export type ThemeTypes = (typeof THEME_OPTIONS)[number] | undefined;

type DashboardMenuSection = {
  title: string;
  items: NavLinkProps[];
};

export type DashboardMenuItems = {
  /**
   * Optional user pins (below team switcher / before Favorites).
   * Distinct from the static Favorites lens block.
   */
  pinned?: DashboardMenuSection | undefined;
  top: DashboardMenuSection;
  middle: DashboardMenuSection;
  /** Optional second middle group (e.g. Documentation under Collections). */
  middleExtra?: DashboardMenuSection | undefined;
  bottom: DashboardMenuSection;
};

export type FieldViewType = "cell" | "form" | "card";

/** Column count a field may occupy in the 12-column form grid (`child-span-*`). */
export type GridSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type Breadcrumb = {
  label: string;
  url?: string | undefined;
  icon?: UnpluginIcon | undefined;
};

export type UnpluginIcon = Component<any, any, any>;

export type SidebarHelpLink = {
  docId: string;
  hash?: string | undefined;
  label?: string | undefined;
};

export type BottomNavLabels = {
  closeDrawer: string;
  openDrawer: string;
  close: string;
  more: string;
  menu: string;
  openMenu: string;
  closeMenu: string;
};

export type ContextSwitcherItem = {
  id: string;
  label: string;
  description?: string | undefined;
  disabled?: boolean | undefined;
};

export type DropdownMenuItem = {
  id?: string | undefined;
  label: string;
  description?: string | undefined;
  icon?: UnpluginIcon | undefined;
  href?: string | undefined;
  active?: boolean | undefined;
  onclick?: (() => void) | undefined;
  disabled?: boolean | undefined;
  severity?: SeverityTypes | undefined;
  items?: DropdownMenuItem[] | undefined;
};

export type DropdownMenuGroup = {
  heading: string;
  items: DropdownMenuItem[];
};
