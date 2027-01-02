<script lang="ts">
    import SectionHeader from "./SectionHeader.svelte";
    import type { Client } from '../lib/types/configs.js';
    import { isEnhancedImage } from '../lib/helpers/isEnhancedImage.js';
    import Card from "../primitives/card/Card.svelte";
    import MessageBlock from "../primitives/MessageBlock.svelte";

    interface Props {
        title: string;
        description?: string | undefined;
        clients: Client[];
    }
    const { title, description, clients }: Props = $props();
</script>

<section class="clients-section v-stack-lg">
    <SectionHeader {title} {description} />
    {#if clients.length === 0}
        <MessageBlock message="No clients to display." />
    {:else}
        <div class="clients-grid">
            {#each clients as client (client.href)}
                <Card span={1} contentPadding="0">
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
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 240px"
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
                </Card>
            {/each}
        </div>
    {/if}
</section>

<style>
    .clients-section {
        width: 100%;
        container-name: clients-section;
        container-type: inline-size;
    }

    .clients-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: var(--spacing-md);
    }

    .clients-grid > :global(.card) {
        grid-column: auto;
        width: 100%;
    }

    a.client-cell {
        position: relative;
        display: block;
        aspect-ratio: 2 / 1;
        overflow: hidden;
        text-decoration: none;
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

    @container clients-section (max-width: 56rem) {
        .clients-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @container clients-section (max-width: 30rem) {
        .clients-grid {
            grid-template-columns: minmax(0, 1fr);
        }
    }
</style>
