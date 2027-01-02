<script lang="ts">
  import Association from "./Association.svelte";
  import NavTree from "../NavTree.svelte";
  import type { WebsiteConfig } from '../../lib/types/configs.js';
  import ButtonAction from "../../primitives/buttons/ButtonAction.svelte";
  import CloseIcon from "@tabler/icons-svelte-runes/icons/x";
  import Drawer from "./Drawer.svelte";
  import { buildDocsNavTree } from "../../lib/helpers/docsNavTree.js";

  type Props = {
    config: WebsiteConfig;
    open?: boolean | undefined;
    onClose?: (() => void) | undefined;
    currentPath?: string | undefined;
  };

  const { config, open = false, onClose, currentPath = "" }: Props = $props();

  const tree = $derived(buildDocsNavTree(config.site.sidebar?.links));
</script>

<Drawer
  {open}
  id="docs-drawer"
  label="Documentation menu"
  variant="full"
  onClose={() => onClose?.()}
>
  <div class="drawer-close-button-wrapper">
    <ButtonAction
      label="Close menu"
      icon={CloseIcon}
      onclick={() => onClose?.()}
    />
  </div>
  <div class="drawer-content">
    <NavTree
      root={tree}
      activeHref={currentPath}
      hideRoot
      label="Documentation"
      onNavigate={() => onClose?.()}
    />

    {#if config.site.sidebar?.associations}
      <div class="footer-associations sidebar-associations">
        {#each config.site.sidebar.associations as item (item.href)}
          <Association {...item} />
        {/each}
      </div>
    {/if}
  </div>
</Drawer>

<style>
  .drawer-close-button-wrapper {
    position: absolute;
    right: var(--spacing-md);
    top: var(--spacing-md);
    z-index: var(--z-index-raised);
  }

  .drawer-content {
    padding: var(--spacing-md);
    overflow: hidden;
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
  }

  .sidebar-associations {
    border-top: var(--border-default);
    flex-shrink: 0;
    margin-bottom: var(--spacing-md);
    padding: var(--spacing-sm) var(--padding-sidebar);
  }
</style>
