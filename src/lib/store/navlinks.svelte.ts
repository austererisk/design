import { PersistedState } from "runed";

type NavLinkState = {
  key: string;
  expanded: boolean;
  children?: NavLinkState[] | undefined;
};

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

  if (found) return [updated, true];
  return [[...nodes, { key, expanded }], true];
}

class NavLinksStore extends PersistedState<NavLinkState[]> {
  constructor() {
    super("navlinks", [], {
      storage: "local",
    });
  }

  isExpanded(key: string, fallback = false): boolean {
    return findNode(this.current, key)?.expanded ?? fallback;
  }

  setExpanded(key: string, expanded: boolean) {
    [this.current] = updateNode(this.current, key, expanded);
  }

  toggle(key: string, fallback = false) {
    this.setExpanded(key, !this.isExpanded(key, fallback));
  }
}

export const navlinksStore = new NavLinksStore();
