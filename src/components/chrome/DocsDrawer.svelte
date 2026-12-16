<script lang="ts">
  import Association from "./Association.svelte";
  import NavLinks from "./DocsNavLinks.svelte";
  import type { WebsiteConfig } from '../../lib/types/configs.js';
  import { fly, fade } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import ButtonAction from "../../primitives/buttons/ButtonAction.svelte";
  import CloseIcon from "@tabler/icons-svelte-runes/icons/x";

  type Props = {
    config: WebsiteConfig;
    open?: boolean | undefined;
    onClose?: (() => void) | undefined;
    currentPath?: string | undefined;
  };

  const { config, open = false, onClose, currentPath = "" }: Props = $props();

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && open) {
      onClose?.();
    }
  }

  const drawerSlide = { x: -300, duration: 300, easing: cubicOut };
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
  <nav
    id="docs-drawer"
    class={["drawer", "no-print", "v-stack"]}
    in:fly={drawerSlide}
    out:fly={drawerSlide}
  >
    <div class="drawer-close-button-wrapper">
      <ButtonAction
        label="Close menu"
        icon={CloseIcon}
        onclick={() => onClose?.()}
      />
    </div>
    <div class="drawer-content">
      <div
        class="v-stack"
        in:fade={{ duration: 150, delay: 100, easing: cubicOut }}
      >
        <NavLinks {config} {currentPath} drawerLayout onclick={() => onClose?.()} />
      </div>

      {#if config.site.sidebar?.associations}
        <div
          class="footer-associations sidebar-associations"
          in:fade={{ duration: 150, delay: 150, easing: cubicOut }}
        >
          {#each config.site.sidebar.associations as item (item.href)}
            <Association {...item} />
          {/each}
        </div>
      {/if}
    </div>
  </nav>
{/if}

<style>
  .drawer-close-button-wrapper {
    position: absolute;
    right: var(--spacing-md);
    top: var(--spacing-md);
    z-index: calc(var(--z-index-modal) + 1);
  }

  nav.drawer {
    position: fixed;
    pointer-events: auto;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100vw;
    background-color: var(--color-bg-primary);
    z-index: calc(var(--z-index-modal) + 1);
  }

  .drawer-content {
    padding: var(--spacing-md);
    overflow-y: auto;
    flex: 1;
    min-height: 0;
    box-sizing: border-box;
  }

  .sidebar-associations {
    border-top: var(--border-default);
    flex-shrink: 0;
    margin-bottom: var(--spacing-md);
    padding: var(--spacing-sm) var(--padding-sidebar);
  }

</style>
