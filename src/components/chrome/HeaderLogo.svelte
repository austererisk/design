<script lang="ts">
    import type { WebsiteConfig } from '../../lib/types/configs.js';

    type Props = {
        config: WebsiteConfig;
    };

    const { config }: Props = $props();

    const logoSrc = $derived(config.site.header?.logo ?? config.site.logo);
</script>

<a
    href="/"
    aria-label={config.site.title}
    aria-roledescription="Home"
    class="header-title-link"
>
    {#if logoSrc}
        <img
            class="header-logo"
            src={logoSrc}
            alt={config.site.title}
            width={config.site.header.logoWidth ?? config.site.logoWidth}
            height={config.site.header.logoHeight ?? config.site.logoHeight}
        />
    {/if}
    {#if config.site.header?.showTitle}
        <h1>{config.site.title}</h1>
    {/if}
</a>

<style>
    .header-title-link {
        display: flex;
        align-items: center;
        height: calc(var(--height-header-website) - 24px);
        color: inherit;
        text-decoration: none;
        display: flex;
        gap: var(--spacing-sm);
        align-items: center;
    }
    .header-title-link img {
        height: 100%;
        width: auto;
    }
    .header-title-link h1 {
        margin: 0;
        font-size: inherit;
        font-weight: inherit;
        font-size: var(--font-size-xl);
        font-weight: var(--font-weight-semibold);
    }
</style>
