<script lang="ts">
    import { tooltip } from '../../lib/helpers/tooltip.svelte.js';
    import type { FieldViewType, GridSpan } from '../../lib/types/ui.js';
    import type { Snippet } from "svelte";

    type FieldWrapperProps = {
        children: Snippet;
        span?: GridSpan | undefined;
        /** Omit for property/properties fields; form section title is used instead. */
        label?: string | undefined;
        /** Optional actions on the right of the label row. Omit or leave empty when unused — empty actions do not affect layout. */
        labelActions?: Snippet | undefined;
        name: string;
        description?: string | undefined;
        required?: boolean | undefined;
        view?: FieldViewType | undefined;
    };

    const {
        children,
        span = 12,
        label,
        labelActions,
        description,
        required = false,
        view = "form",
    }: FieldWrapperProps = $props();
</script>

<div
    class={["form-field", "v-stack-xs", "min-w-0", `child-span-${span}`]}
    data-view={view}
>
    {#if label}
        <div
            class="form-field-label h-stack-sm"
            {@attach tooltip(description)}
            class:field-label-tooltip={description !== undefined}
        >
            {label}
            {#if required}
                <span class="required">*</span>
            {/if}
            {#if labelActions}
                <div class="form-field-label-actions">
                    {@render labelActions()}
                </div>
            {/if}
        </div>
    {/if}
    {@render children()}
</div>

<style>
    .field-label-tooltip {
        cursor: pointer;
        /* Shrink-wrap so the tooltip anchors to the label text, not the field lane. */
        width: max-content;
        max-width: 100%;
    }

    .form-field-label {
        color: var(--color-text-secondary);
        text-transform: capitalize;
        font-size: var(--font-size-md);
    }

    .form-field[data-view="card"] > .form-field-label {
        font-size: var(--font-size-xs);
    }

    .required {
        font-size: var(--font-size-md);
    }

    .form-field-label-actions:empty {
        display: none;
    }

    .form-field-label-actions:not(:empty) {
        margin-inline-start: auto;
        display: flex;
        align-items: center;
    }
</style>
