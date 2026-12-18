<script lang="ts">
  import Association from "./Association.svelte";
  import NavLinks from "./DocsNavLinks.svelte";
  import type { WebsiteConfig } from '../../lib/types/configs.js';
  import ButtonAction from "../../primitives/buttons/ButtonAction.svelte";
  import CloseIcon from "@tabler/icons-svelte-runes/icons/x";
  import { trapTabKey } from "../../lib/helpers/focusTrap.js";

  type Props = {
    config: WebsiteConfig;
    open?: boolean | undefined;
    onClose?: (() => void) | undefined;
    currentPath?: string | undefined;
  };

  const { config, open = false, onClose, currentPath = "" }: Props = $props();

  let drawer = $state<HTMLElement | null>(null);
  let previouslyFocused: HTMLElement | null = null;
  let wasOpen = false;

  $effect(() => {
    if (open) {
      if (!wasOpen) {
        previouslyFocused =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
        wasOpen = true;
        drawer?.querySelector<HTMLElement>("a[href], button")?.focus();
      }
    } else if (wasOpen) {
      wasOpen = false;
      const target = previouslyFocused;
      previouslyFocused = null;
      if (target?.isConnected) target.focus();
    }
  });

  function handleKeydown(event: KeyboardEvent) {
    if (!open) return;
    if (event.key === "Tab" && drawer) {
      trapTabKey(event, drawer);
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      onClose?.();
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<nav
  id="docs-drawer"
  class={["drawer", "no-print", "v-stack"]}
  hidden={!open}
  inert={!open}
  bind:this={drawer}
>
  <div class="drawer-close-button-wrapper">
    <ButtonAction
      label="Close menu"
      icon={CloseIcon}
      onclick={() => onClose?.()}
    />
  </div>
  <div class="drawer-content">
    <div class="v-stack">
      <NavLinks {config} {currentPath} drawerLayout onclick={() => onClose?.()} />
    </div>

    {#if config.site.sidebar?.associations}
      <div class="footer-associations sidebar-associations">
        {#each config.site.sidebar.associations as item (item.href)}
          <Association {...item} />
        {/each}
      </div>
    {/if}
  </div>
</nav>

<style>
  .drawer-close-button-wrapper {
    position: absolute;
    right: var(--spacing-md);
    top: var(--spacing-md);
    z-index: var(--z-index-raised);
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
    z-index: var(--z-index-shell);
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
