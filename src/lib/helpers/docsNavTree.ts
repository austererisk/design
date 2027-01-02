import type { SidebarNavLink } from "../types/configs.js";
import type { NavTreeItem } from "../../components/NavTree.svelte";

function toNavTreeItem(link: SidebarNavLink): NavTreeItem {
	return {
		id: link.href,
		label: link.label,
		href: link.href,
		...(link.newTab ? { newTab: true } : {}),
		...(link.children?.length ? { children: link.children.map(toNavTreeItem) } : {}),
	};
}

/** Build a single tree root for the docs sidebar, including the Home link. */
export function buildDocsNavTree(links: readonly SidebarNavLink[] | undefined): NavTreeItem {
	return {
		id: "__docs_root__",
		label: "",
		children: [
			{ id: "__docs_home__", label: "Home", href: "/" },
			...(links ?? []).map(toNavTreeItem),
		],
	};
}
