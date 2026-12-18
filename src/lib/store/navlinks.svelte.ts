import { PersistedState } from "runed";

type NavLinkState = {
  key: string;
  expanded: boolean;
  children?: NavLinkState[] | undefined;
};

function isValidNode(value: unknown): value is NavLinkState {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const node = value as Record<string, unknown>;
  if (typeof node.key !== "string" || typeof node.expanded !== "boolean") {
    return false;
  }
  if (node.children === undefined) return true;
  return Array.isArray(node.children) && node.children.every(isValidNode);
}

function isValidNavLinks(value: unknown): value is NavLinkState[] {
  return Array.isArray(value) && value.every(isValidNode);
}

function deserializeNavLinks(raw: string): NavLinkState[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    return isValidNavLinks(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function findNode(nodes: NavLinkState[], key: string): NavLinkState | undefined {
  for (const node of nodes) {
    if (node.key === key) return node;
    if (node.children?.length) {
      const found = findNode(node.children, key);
      if (found) return found;
    }
  }
}

function updateNode(
  nodes: NavLinkState[],
  key: string,
  expanded: boolean,
): [NavLinkState[], boolean] {
  let found = false;

  const updated = nodes.map((node) => {
    if (node.key === key) {
      found = true;
      return { ...node, expanded };
    }

    if (!node.children?.length) return node;

    const [children, childFound] = updateNode(node.children, key, expanded);
    if (childFound) {
      found = true;
      return { ...node, children };
    }

    return node;
  });

  return [updated, found];
}

class NavLinksStore extends PersistedState<NavLinkState[]> {
  constructor() {
    super("navlinks", [], {
      storage: "local",
      serializer: {
        serialize: (value) => JSON.stringify(value),
        deserialize: deserializeNavLinks,
      },
    });
  }

  isExpanded(key: string, fallback = false): boolean {
    const nodes = isValidNavLinks(this.current) ? this.current : [];
    return findNode(nodes, key)?.expanded ?? fallback;
  }

  setExpanded(key: string, expanded: boolean) {
    const current = isValidNavLinks(this.current) ? this.current : [];
    const [updated, found] = updateNode(current, key, expanded);
    this.current = found ? updated : [...updated, { key, expanded }];
  }

  toggle(key: string, fallback = false) {
    this.setExpanded(key, !this.isExpanded(key, fallback));
  }
}

export const navlinksStore = new NavLinksStore();
