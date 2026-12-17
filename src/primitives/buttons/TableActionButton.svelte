<script lang="ts">
    import type { HTMLButtonAttributes } from "svelte/elements";
    import { isAppHref } from '../../lib/helpers/isAppHref.js';
    import { tooltip } from '../../lib/helpers/tooltip.svelte.js';
    import type { SeverityTypes } from '../../lib/types/ui.js';
    import type { UnpluginIcon } from '../../lib/types/ui.js';
    import HelpIcon from "@tabler/icons-svelte-runes/icons/help";

    type Props = HTMLButtonAttributes & {
        label: string;
        icon?: UnpluginIcon | undefined;
        href?: string | undefined;
        disabled?: boolean | undefined;
        severity?: SeverityTypes | undefined;
    };

    const {
        label,
        icon: Icon = HelpIcon,
        href,
        onclick,
        disabled,
        severity = "default",
    }: Props = $props();

    function handleClick(
        e: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement },
    ) {
        if (disabled) {
            e.preventDefault();
            return;
        }

        if (href) {
            window.open(href, "_blank");
        } else {
            onclick?.(e);
        }
    }
</script>

{#if isAppHref(href) && !disabled}
    <a
        {href}
        {@attach tooltip(label)}
        aria-label={label}
        data-variant="text"
        data-severity={severity}
    >
        <Icon />
    </a>
{:else}
    <button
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
