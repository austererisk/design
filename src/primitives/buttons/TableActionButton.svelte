<script lang="ts">
    import type { HTMLAttributes } from "svelte/elements";
    import { isAppHref } from '../../lib/helpers/isAppHref.js';
    import { tooltip } from '../../lib/helpers/tooltip.svelte.js';
    import type { SeverityTypes } from '../../lib/types/ui.js';
    import type { UnpluginIcon } from '../../lib/types/ui.js';
    import HelpIcon from "@tabler/icons-svelte-runes/icons/help";

    type Props = Omit<HTMLAttributes<HTMLElement>, "onclick"> & {
        label: string;
        icon?: UnpluginIcon | undefined;
        href?: string | undefined;
        disabled?: boolean | undefined;
        severity?: SeverityTypes | undefined;
        onclick?: ((event: MouseEvent) => void) | undefined;
    };

    const {
        label,
        icon: Icon = HelpIcon,
        href,
        onclick,
        disabled = false,
        severity = "default",
        ...restProps
    }: Props = $props();

    const isExternalHttp = $derived(Boolean(href && /^https?:/i.test(href)));

    function handleClick(e: MouseEvent) {
        if (disabled) {
            e.preventDefault();
            return;
        }
        onclick?.(e);
    }
</script>

{#if href && !disabled}
    <a
        {...restProps}
        {href}
        target={isExternalHttp ? "_blank" : undefined}
        rel={isExternalHttp ? "noopener noreferrer" : undefined}
        {@attach tooltip(label)}
        aria-label={label}
        data-variant="text"
        data-severity={severity}
        onclick={onclick ? handleClick : undefined}
    >
        <Icon />
    </a>
{:else}
    <button
        {...restProps}
        type="button"
        {@attach tooltip(label)}
        aria-label={label}
        data-variant="text"
        data-severity={severity}
        data-href={href}
        onclick={handleClick}
        {disabled}
    >
        <Icon />
    </button>
{/if}

<style>
    :is(button, a) {
        all: unset;
        box-sizing: border-box;
        height: var(--height-button);
        width: var(--width-button);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        gap: var(--gap-button);
        padding: var(--spacing-xs);
        font-size: var(--font-size-button);
        font-weight: var(--font-weight-medium);
        cursor: pointer;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        text-decoration: none;
        transition: var(--transition-hover);

        &:hover {
            opacity: var(--opacity-hover);
        }
        &:focus-visible {
            outline: 2px solid var(--color-focus);
            outline-offset: 2px;
        }
        &:active {
            opacity: var(--opacity-hover);
        }
    }
    [data-severity="error"] {
        color: var(--color-text-error);
    }

    [data-severity="warning"] {
        color: var(--color-text-warning);
    }

    [data-severity="success"] {
        color: var(--color-text-success);
    }

    [data-severity="info"] {
        color: var(--color-text-info);
    }

    [data-severity="default"] {
        color: var(--color-text-secondary);
    }
    :is(button, a):not(:last-child) {
        margin-right: var(--spacing-xs);
    }
</style>
