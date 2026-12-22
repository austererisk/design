<script lang="ts">
  import Association from "./Association.svelte";
  import NavLinks from "./DocsNavLinks.svelte";
  import type { WebsiteConfig } from '../../lib/types/configs.js';

  type Props = {
    config: WebsiteConfig;
    currentPath?: string | undefined;
  };

  const { config, currentPath = "" }: Props = $props();
</script>

<nav class={["drawer", "no-print", "v-stack"]}>
  <div class="v-stack drawer-content">
    <NavLinks {config} {currentPath} />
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
    height: calc(100vh - var(--height-header-website));
    overflow-y: auto;
  }

  .drawer-content {
    padding: var(--spacing-md);
    overflow-y: auto;
    flex: 1;
    min-height: 0; /* Allows flex item to shrink below its content size */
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
