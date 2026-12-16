<script lang="ts">
    import Title from "../primitives/Title.svelte";
    import Description from "../primitives/Description.svelte";
    import HelpLink from "../primitives/HelpLink.svelte";
    import type { Snippet } from "svelte";
    import type { HTMLAttributes } from "svelte/elements";
    import type { UnpluginIcon } from '../lib/types/ui.js';

    type Props = {
        title: string;
        description?: string | undefined;
        icon?: UnpluginIcon | undefined;
        /** Compact help (?) beside the title — same as former InlineAction help. */
        helpDocId?: string | undefined;
        helpHash?: string | undefined;
        action?: Snippet | undefined;
        titleProps?: HTMLAttributes<HTMLHeadingElement> | undefined;
        descriptionProps?: HTMLAttributes<HTMLSpanElement> | undefined;
    };
    const {
        title,
        description,
        icon,
        helpDocId,
        helpHash,
        action,
        titleProps,
        descriptionProps,
    }: Props = $props();
</script>

<div class="title-description-icon">
    <div class="copy v-stack-xs">
        <div class="h-stack-xs">
            <Title {icon} {titleProps}>
                {title}
            </Title>
            {#if helpDocId}
                <HelpLink
                    docId={helpDocId}
                    hash={helpHash}
                    size="compact"
                    variant="icon"
                />
            {/if}
        </div>
        {#if description}
            <Description {descriptionProps}>
                {description}
            </Description>
        {/if}
    </div>
    {#if action}
        <div class="action">
            {@render action()}
        </div>
    {/if}
</div>

<style>
    .title-description-icon {
        grid-column: span 12;
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: var(--spacing-md);
        @media (max-width: 768px) {
            flex-direction: column;
            align-items: stretch;
            grid-column: span 12;
        }
    }

    .copy {
        min-width: 0;
        @media (max-width: 768px) {
            width: 100%;
        }
    }

    .copy :global(.description) {
        @media (max-width: 768px) {
            width: 100%;
        }
    }

    .action {
        flex-shrink: 0;
        @media (max-width: 768px) {
            width: 100%;
        }
    }

    .action > :global(*) {
        @media (max-width: 768px) {
            width: 100%;
        }
    }
</style>
