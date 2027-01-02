<script lang="ts">
  import Association from "./Association.svelte";
  import NavTree from "../NavTree.svelte";
  import type { WebsiteConfig } from '../../lib/types/configs.js';
  import { buildDocsNavTree } from "../../lib/helpers/docsNavTree.js";

  type Props = {
    config: WebsiteConfig;
    currentPath?: string | undefined;
  };

  const { config, currentPath = "" }: Props = $props();

  const tree = $derived(buildDocsNavTree(config.site.sidebar?.links));
</script>

<nav class={["drawer", "no-print", "v-stack"]}>
  <div class="drawer-content">
    <NavTree root={tree} activeHref={currentPath} hideRoot label="Documentation" />
  </div>

  {#if config.site.sidebar?.associations}
    <div class="footer-associations sidebar-associations">
      {#each config.site.sidebar.associations as item (item.href)}
        <Association {...item} />
      {/each}
    </div>
  {/if}
</nav>

<style>
  nav {
    /* Mobile */
    @media screen and (max-width: 768px) {
      display: none;
    }
  }
  nav.drawer {
    grid-area: nav;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
  }

  .drawer-content {
    padding: var(--spacing-md);
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .sidebar-associations {
    border-top: var(--border-default);
    flex-shrink: 0; /* Prevents the associations from being compressed */
    margin-bottom: var(--spacing-md);
    padding-top: var(--spacing-sm);
    padding-bottom: var(--spacing-sm);
    padding-left: var(--padding-sidebar);
    padding-right: var(--padding-sidebar);
  }
</style>
