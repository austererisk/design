<script lang="ts">
    import type { ButtonVariant, SeverityTypes } from "../../lib/types/ui.js";
    import type { HTMLAttributes } from "svelte/elements";
    import type { Snippet } from "svelte";
    import type { UnpluginIcon } from "../../lib/types/ui.js";
    import { tooltip } from "../../lib/helpers/tooltip.svelte.js";
    import { getMessageBlockButtonStyle } from "../../lib/helpers/messageBlockContext.js";

    type Props = {
        label: string;
        iconOnly?: boolean | undefined;
        icon?: UnpluginIcon | undefined;
        svg?: string | undefined;
        href?: string | undefined;
        download?: string | undefined;
        loading?: boolean | undefined;
        disabled?: boolean | undefined;
        variant?: ButtonVariant | undefined;
        severity?: SeverityTypes | undefined;
        onclick?: ((event: MouseEvent) => unknown) | undefined;
        fullWidth?: boolean | undefined;
        /** Icon + label start-aligned (full-width sidebar triggers). Default centers. */
        alignLeft?: boolean | undefined;
        type?: "button" | "submit" | "reset" | undefined;
        target?: string | undefined;
        children?: Snippet | undefined;
    } & Omit<HTMLAttributes<HTMLElement>, "label" | "type" | "onclick">;
    const {
        label,
        iconOnly = false,
        icon: Icon,
        svg,
        href,
        download,
        onclick,
        loading,
        disabled,
        variant = "default",
        severity = "default",
        fullWidth = false,
        alignLeft = false,
        type = "button",
        target,
        class: className,
        children,
        ...props
    }: Props = $props();

    const messageBlockStyle = getMessageBlockButtonStyle();
    const resolvedVariant = $derived(messageBlockStyle ? "text" : variant);
    const resolvedSeverity = $derived(messageBlockStyle ? messageBlockStyle.severity : severity);

    const opensNewTab = $derived(Boolean(href?.startsWith("http")));

    function handleClick(e: MouseEvent) {
        if (loading || disabled) {
            e.preventDefault();
            return;
        }

        void onclick?.(e);
    }
</script>

{#snippet iconComponent()}
    {#if Icon}
        <Icon />
    {/if}

    {#if svg}
        {@html svg}
    {/if}
{/snippet}

{#if href && !loading && !disabled}
    <a
        {href}
        {download}
        target={target ?? (opensNewTab ? "_blank" : undefined)}
        rel={opensNewTab ? "noopener noreferrer" : undefined}
        data-variant={resolvedVariant}
        data-severity={resolvedSeverity}
        data-full-width={fullWidth}
        data-align-left={alignLeft}
        data-icon-only={iconOnly}
        aria-label={iconOnly ? label : undefined}
        {@attach tooltip(iconOnly ? label : undefined)}
        class={className}
        onclick={handleClick}
        {...props}
    >
        {@render iconComponent()}
        {#if children}
            {@render children()}
        {:else if !iconOnly}
            {label}
        {/if}
    </a>
{:else}
    <button
        {type}
        data-variant={resolvedVariant}
        data-severity={resolvedSeverity}
        onclick={handleClick}
        data-full-width={fullWidth}
        data-align-left={alignLeft}
        data-icon-only={iconOnly}
        aria-label={iconOnly ? label : undefined}
        {@attach tooltip(iconOnly ? label : undefined)}
        disabled={loading || disabled}
        class={className}
        {...props}
    >
        {@render iconComponent()}
        {#if children}
            {@render children()}
        {:else if !iconOnly}
            {label}
        {/if}
    </button>
{/if}

<style>
    :is(button, a) {
        all: unset;
        box-sizing: border-box;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        gap: var(--gap-button);
        border-radius: var(--border-radius);
        border: var(--border-width) solid;
        font-size: var(--font-size-button);
        font-weight: var(--font-weight-medium);
        cursor: pointer;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 0;
        max-width: 100%;
        text-decoration: none;
        /* Grid/flex parents stretch items; a control keeps its content width unless fullWidth. */
        justify-self: start;

        & :global(svg) {
            flex-shrink: 0;
            display: block;
            width: var(--icon-size-button);
            height: var(--icon-size-button);
            color: inherit;
        }
        &:hover {
            opacity: var(--opacity-hover);
        }
        &:focus-visible {
            border-color: var(--color-focus);
        }
    }

    /* Variant styles - shape, borders, padding */
    [data-variant="default"] {
        height: var(--height-button);
        min-height: var(--height-button);
        padding: var(--padding-button);
        border: var(--border-width) solid;
        transition: var(--transition-hover);

        &:active {
            opacity: var(--opacity-hover);
        }
    }

    [data-variant="transparent"] {
        height: var(--height-button);
        min-height: var(--height-button);
        padding: var(--padding-button);
        border: var(--border-width) solid transparent;
        background-color: transparent;
        transition: var(--transition-hover);

        &:active {
            opacity: var(--opacity-hover);
        }
    }

    [data-variant="text"] {
        height: auto;
        padding: 0;
        border: none;
        background-color: transparent;
    }

    /*
	 * Stretch across a column stack (v-stack). Do not use `flex: 1` — in a
	 * column that grows/shrinks height, and with `overflow: hidden` flex min
	 * size can collapse below `--height-button` (e.g. accordion content).
	 */
    [data-full-width="true"] {
        width: 100%;
        justify-self: stretch;
        flex-shrink: 0;
        align-self: stretch;
    }

    [data-align-left="true"] {
        justify-content: flex-start;
    }

    [data-icon-only="true"] {
        width: var(--height-button);
        min-width: var(--height-button);
        padding: 0;
        gap: 0;
        border-color: transparent;
        background-color: transparent;
        justify-content: center;
    }

    /* Filled severity: styles/src/severity.css */
    [data-severity="default"]:not([data-variant="primary"]):not(
            [data-variant="default"]
        ):not([data-variant="transparent"]) {
        color: var(--color-text-secondary);
    }

    /* Color-only severity for text buttons. */
    [data-variant="text"][data-severity="error"] {
        color: var(--color-text-error);
    }

    [data-variant="text"][data-severity="warning"] {
        color: var(--color-text-warning);
    }

    [data-variant="text"][data-severity="success"] {
        color: var(--color-text-success);
    }

    [data-variant="text"][data-severity="info"] {
        color: var(--color-text-info);
    }

    [data-variant="primary"] {
        height: var(--height-button);
        min-height: var(--height-button);
        padding: var(--padding-button);
        border: var(--border-width) solid var(--color-primary);
        color: var(--color-white);
        background-color: var(--color-primary);
        transition: var(--transition-hover);

        &:active {
            opacity: var(--opacity-hover);
        }
    }
</style>
