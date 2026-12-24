<script lang="ts">
    import { tooltip } from '../../lib/helpers/tooltip.svelte.js';
    import Error from '../../primitives/Error.svelte';
    import type { FieldViewType, GridSpan } from '../../lib/types/ui.js';
    import type { Snippet } from "svelte";

    type FieldWrapperProps = {
        children: Snippet;
        span?: GridSpan | undefined;
        /** Omit for property/properties fields; form section title is used instead. */
        label?: string | undefined;
        /** Optional actions on the right of the label row. Omit or leave empty when unused — empty actions do not affect layout. */
        labelActions?: Snippet | undefined;
        description?: string | undefined;
        required?: boolean | undefined;
        view?: FieldViewType | undefined;
        /** Field-level validation message. */
        error?: string | undefined;
        /** Optional stable DOM id for the error message. */
        errorId?: string | undefined;
    };

    const {
        children,
        span = 12,
        label,
        labelActions,
        description,
        required = false,
        view = "form",
        error,
        errorId: providedErrorId,
    }: FieldWrapperProps = $props();

    const uid = $props.id();
    const errorId = $derived(error ? (providedErrorId ?? `${uid}-error`) : undefined);
    const descriptionId = $derived(
        description !== undefined ? `${uid}-description` : undefined,
    );
</script>

<div
    class={["form-field", "v-stack-xs", "min-w-0", `child-span-${span}`]}
    data-view={view}
    data-invalid={error ? "true" : undefined}
    aria-invalid={error ? true : undefined}
    aria-describedby={errorId}
>
    {#if label}
        <div class="form-field-label h-stack-sm">
            {#if description !== undefined}
                <button
                    type="button"
                    class="field-label-tooltip"
                    {@attach tooltip(description)}
                    aria-describedby={descriptionId}
                >
                    {label}
                    {#if required}
                        <span class="required">*</span>
                    {/if}
                </button>
            {:else}
                <span class="field-label-text">
                    {label}
                    {#if required}
                        <span class="required">*</span>
                    {/if}
                </span>
            {/if}
            {#if labelActions}
                <div class="form-field-label-actions">
                    {@render labelActions()}
                </div>
            {/if}
        </div>
        {#if description !== undefined}
            <span id={descriptionId} class="visually-hidden">{description}</span>
        {/if}
    {/if}
    {@render children()}
    <Error {error} id={errorId} role="alert" />
</div>

<style>
    .field-label-text,
    .field-label-tooltip {
        display: inline-flex;
        align-items: center;
        gap: var(--spacing-sm);
        /* Shrink-wrap so the tooltip anchors to the label text, not the field lane. */
        width: max-content;
        max-width: 100%;
        color: inherit;
        font: inherit;
    }

    .field-label-tooltip {
        all: unset;
        display: inline-flex;
        align-items: center;
        gap: var(--spacing-sm);
        width: max-content;
        max-width: 100%;
        border: var(--border-width) solid transparent;
        border-radius: var(--border-radius);
        cursor: pointer;
        &:focus-visible {
            border-color: var(--color-focus);
        }
    }

    .form-field-label {
        color: var(--color-text-secondary);
        font-size: var(--font-size-md);
    }

    .form-field[data-view="card"] > .form-field-label {
        font-size: var(--font-size-sm);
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
