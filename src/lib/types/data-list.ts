import type { Component } from "svelte";
import type { SeverityTypes, UnpluginIcon } from "./ui.js";

/** Font weight token names exposed by `DataList`. */
export type DataListWeight = "normal" | "medium" | "semibold";

/** Font size token names exposed by `DataList`. */
export type DataListSize = "sm" | "md";

/** Severity token names used for property text and icon colour. */
export type DataListColor = SeverityTypes;

export type DataListComponent = Component<any, any, any>;

export type DataListProperty = {
	/** Optional label shown above the value in secondary text. */
	label?: string | undefined;
	value?: string | number | null | undefined;
	icon?: UnpluginIcon | undefined;
	weight?: DataListWeight | undefined;
	size?: DataListSize | undefined;
	color?: DataListColor | undefined;
	/** Render the value as a link when no custom component is supplied. */
	href?: string | undefined;
	/** Custom component rendered instead of the plain value text. */
	component?: DataListComponent | undefined;
	/** Additional props passed to the custom component. */
	componentProps?: Record<string, unknown> | undefined;
};

export type DataListAction = {
	/** Custom component rendered in the trailing action area. */
	component: DataListComponent;
	/** Additional props passed to the action component. */
	componentProps?: Record<string, unknown> | undefined;
};

type DataListItemBase = {
	id: string;
	properties: DataListProperty[];
	active?: boolean | undefined;
	onclick?: ((event: MouseEvent) => void) | undefined;
};

export type DataListItem = DataListItemBase &
	(
		| { href: string; action?: never }
		| { href?: never; action: DataListAction }
		| { href?: never; action?: never }
	);
