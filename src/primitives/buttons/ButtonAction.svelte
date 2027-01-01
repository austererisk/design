<script lang="ts">
    import { tooltip } from '../../lib/helpers/tooltip.svelte.js';
    import type {
        ButtonVariant,
        SeverityTypes,
        UnpluginIcon,
    } from '../../lib/types/ui.js';

    type Props = {
        variant?: ButtonVariant | undefined;
        severity?: SeverityTypes | undefined;
        onclick?: (() => void) | undefined;
        href?: string | undefined;
        target?: string | undefined;
        label: string;
        icon?: UnpluginIcon | undefined;
        svg?: string | undefined;
        active?: boolean | undefined;
        disabled?: boolean | undefined;
        "aria-disabled"?: boolean | undefined;
        "aria-expanded"?: boolean | undefined;
        "aria-controls"?: string | undefined;
        "aria-pressed"?: boolean | "mixed" | undefined;
    };
    const {
        onclick,
        href,
        target,
        label,
        icon: Icon,
        svg,
        variant = "transparent",
        severity = "default",
        active = false,
        disabled = false,
        "aria-disabled": ariaDisabled,
        "aria-expanded": ariaExpanded,
        "aria-controls": ariaControls,
        "aria-pressed": ariaPressed,
    }: Props = $props();

    function handleClick(e: MouseEvent) {
        if (disabled || ariaDisabled) {
            e.preventDefault();
            return;
        }

        onclick?.();
    }

    const opensNewTab = $derived(Boolean(href?.startsWith("http")));
</script>

{#snippet content()}
    {#if Icon}
        <Icon />
    {/if}
    {#if svg}
        {@html svg}
    {/if}
{/snippet}

{#if href && !disabled}
    <a
        {href}
        target={opensNewTab ? (target ?? "_blank") : undefined}
        rel={opensNewTab ? "noopener noreferrer" : undefined}
        data-variant={variant}
        data-severity={severity}
        data-active={active}
        aria-label={label}
        aria-disabled={ariaDisabled}
        aria-expanded={ariaExpanded}
        aria-controls={ariaControls}
        {@attach tooltip(label)}
        onclick={handleClick}
    >
        {@render content()}
    </a>
{:else}
    <button
        type="button"
        onclick={handleClick}
        data-variant={variant}
        data-severity={severity}
        data-active={active}
        {disabled}
        aria-disabled={ariaDisabled}
        aria-label={label}
        aria-expanded={ariaExpanded}
        aria-controls={ariaControls}
        aria-pressed={ariaPressed}
        {@attach tooltip(label)}
    >
        {@render content()}
    </button>
{/if}

<style>
    :is(button, a) {
        all: unset;
        box-sizing: border-box;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        border: var(--border-width) solid transparent;
        border-radius: var(--border-radius);
        cursor: pointer;
        text-decoration: none;
        width: var(--height-button);
        height: var(--height-button);
        &:hover {
            opacity: var(--opacity-hover);
        }
        &:focus-visible {
            border-color: var(--color-focus);
        }
        &[data-active="true"],
        &[aria-pressed="true"] {
            background-color: var(--color-bg-hover);
        }
    }

    /* Variant styles - same structure as Button.svelte */
    [data-variant="default"] {
        border: var(--border-default);
    }

    [data-variant="transparent"] {
        border: var(--border-width) solid transparent;
        background-color: transparent;
    }

    [data-variant="text"] {
        border: none;
        background-color: transparent;
    }
    /* Filled severity: styles/src/severity.css */
</style>
