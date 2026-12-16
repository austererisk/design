<script lang="ts">
    import SectionHeader from "./SectionHeader.svelte";
    import type { Client } from '../lib/types/configs.js';
    import { isEnhancedImage } from '../lib/helpers/isEnhancedImage.js';

    interface Props {
        title: string;
        description?: string | undefined;
        clients: Client[];
    }
    const { title, description, clients }: Props = $props();
</script>

<section class="clients-section v-stack-lg">
    <SectionHeader {title} {description} />
    <div class="clients-grid">
        {#each clients as client (client.href)}
            <a
                href={client.href}
                target="_blank"
                rel="noopener noreferrer"
                title={client.name}
                class="client-cell"
            >
                <span class="client-logo-slot">
                    {#if isEnhancedImage(client.logo)}
                        <enhanced:img
                            class="client-logo"
                            src={client.logo}
                            alt={client.name}
                            loading="lazy"
                            decoding="async"
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 190px"
                        />
                    {:else}
                        <img
                            class="client-logo"
                            src={typeof client.logo === "string" ? client.logo : client.logo.img.src}
                            alt={client.name}
                            loading="lazy"
                            decoding="async"
                        />
                    {/if}
                </span>
            </a>
        {/each}
    </div>
</section>

<style>
    .clients-grid {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: var(--spacing-md);
    }

    a.client-cell {
        position: relative;
        display: block;
        aspect-ratio: 2 / 1;
        overflow: hidden;
        background-color: var(--color-bg-secondary);
        border: var(--border-default);
        border-radius: var(--border-radius);
        text-decoration: none;
        transition: background-color 0.2s ease;
    }

    a.client-cell:hover {
        background-color: var(--color-bg-hover);
    }

    .client-logo-slot {
        position: absolute;
        inset: var(--spacing-md);
        display: grid;
    }

    .client-logo,
    .client-logo-slot :global(picture),
    .client-logo-slot :global(img) {
        display: block;
        width: 100%;
        height: 100%;
        min-width: 0;
        min-height: 0;
        object-fit: contain;
        object-position: center;
    }

    @media (max-width: 1024px) {
        .clients-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }
    }

    @media (max-width: 640px) {
        .clients-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }
</style>
