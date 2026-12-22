<script lang="ts">
    import type { Snippet } from "svelte";
    import type { HTMLAttributes } from "svelte/elements";
    import type { UnpluginIcon } from '../lib/types/ui.js';
    import TitleDescriptionHeader from "./TitleDescriptionHeader.svelte";

    type Props = {
        title: string;
        description?: string | undefined;
        icon?: UnpluginIcon | undefined;
        /** Compact help (?) beside the title. */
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
    <TitleDescriptionHeader
        {title}
        {description}
        {icon}
        {helpDocId}
        {helpHash}
        {action}
        {titleProps}
        {descriptionProps}
    />
</div>

<style>
    .title-description-icon {
        grid-column: span 12;
    }
</style>
