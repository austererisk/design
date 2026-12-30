<script lang="ts">
    import { untrack } from "svelte";
    import { Combobox, type WithoutChildrenOrChild, mergeProps } from "bits-ui";
    import DownIcon from "@tabler/icons-svelte-runes/icons/chevron-down";
    import CheckIcon from "@tabler/icons-svelte-runes/icons/check";
    import type { FieldViewType, UnpluginIcon } from '../../lib/types/ui.js';
    import { tooltip } from '../../lib/helpers/tooltip.svelte.js';
    import Error from "../Error.svelte";
    import { keyboardOverlapPx } from "./keyboard-overlap.js";
    import Button from "../buttons/Button.svelte";
    import { getDialogPortalTarget } from "../../lib/helpers/dialogPortalTarget.js";
    import { getFieldContext, joinIds } from "../../lib/helpers/fieldContext.js";

    /** `ComboboxField` / `Combobox.Root` item; `icon` is optional (Tabler short name or full Iconify id). */
    type ComboboxFieldItem = {
        value: string;
        label: string;
        disabled?: boolean | undefined;
        icon?: UnpluginIcon | undefined;
    };

    type Props = Omit<Combobox.RootProps, "items" | "inputValue"> & {
        items?: ComboboxFieldItem[] | undefined;
        /** Input props; `autocomplete` defaults to `off`. Pass an explicit token only when needed. */
        inputProps?: WithoutChildrenOrChild<Combobox.InputProps> | undefined;
        contentProps?: WithoutChildrenOrChild<Combobox.ContentProps> | undefined;
        /** Field-level validation message. */
        error?: string | undefined;
        view?: FieldViewType | undefined;
        /** Empty-result copy; defaults to English. Apps pass their translated string. */
        emptyLabel?: string | undefined;
        /** Accessible name and tooltip for the icon-only options trigger. */
        triggerLabel?: string | undefined;
        /** Called with the trimmed query when the create action is used. */
        onCreate?: ((query: string) => void | Promise<void>) | undefined;
        /** Prefix for the create action label; defaults to `Create`. */
        createLabel?: string | undefined;
    };

    /** Spread props for Root; omit keys we pass explicitly or bind. */
    type ComboboxRootSpread = Omit<
        Combobox.RootProps,
        "items" | "type" | "value" | "open" | "inputValue"
    >;

    let {
        items = [],
        value = $bindable(),
        open = $bindable(false),
        inputProps,
        contentProps,
        type,
        error,
        view = "form",
        emptyLabel = "No results found",
        triggerLabel = "Open options",
        onCreate,
        createLabel = "Create",
        onOpenChange,
        ...restProps
    }: Props = $props();

    const uid = $props.id();
    const field = getFieldContext();
    const fieldError = $derived(field?.error() ?? error);
    const ownsError = $derived(field?.error() === undefined);
    const errorId = $derived(
        fieldError ? (field?.errorId() ?? `${uid}-error`) : undefined,
    );
    const describedById = $derived(field?.descriptionId());
    const effectiveAriaInvalid = $derived(
        fieldError ? true : inputProps?.["aria-invalid"],
    );
    const effectiveAriaDescribedBy = $derived(
        fieldError
            ? joinIds(inputProps?.["aria-describedby"], describedById, errorId)
            : joinIds(inputProps?.["aria-describedby"], describedById),
    );
    const effectiveRequired = $derived(field?.required());
    const dialogPortalTarget = getDialogPortalTarget();
    const portalTarget = $derived(dialogPortalTarget?.() ?? undefined);

    let searchValue = $state("");
    /** Bumps when the keyboard resizes the visual viewport so bits-ui repositions. */
    let keyboardInset = $state(0);

    /** Mirrors selected label(s) into Root `inputValue` when `value` is set outside the menu (bits-ui uses `inputValue` for the visible text). */
    let inputValue = $state("");

    const itemsKey = $derived(
        items.map((i) => `${i.value}\0${i.label}`).join("\n"),
    );

    function syncInputFromValue() {
        const list = untrack(() => items);
        const v = value;
        if (type === "multiple" && Array.isArray(v)) {
            inputValue = v
                .map((val) => list.find((i) => i.value === val)?.label)
                .filter((x): x is string => Boolean(x))
                .join(", ");
            return;
        }
        const sv = typeof v === "string" ? v : "";
        if (sv === "") {
            inputValue = "";
            return;
        }
        const item = list.find((i) => i.value === sv);
        inputValue = item?.label ?? "";
    }

    $effect(() => {
        void itemsKey;
        void value;
        void type;
        if (open && untrack(() => searchValue.trim().length > 0)) return;
        syncInputFromValue();
    });

    function filterQuery(raw: string): string {
        const t = raw.trim().toLowerCase();
        const colon = t.indexOf(":");
        return colon === -1 ? t : t.slice(colon + 1);
    }

    const trimmedQuery = $derived(searchValue.trim());

    const filteredItems = $derived.by(() => {
        const q = filterQuery(searchValue);
        if (q === "") return items;
        return items.filter(
            (item) =>
                item.label.toLowerCase().includes(q) ||
                item.value.toLowerCase().includes(q),
        );
    });

    const exactMatch = $derived(
        trimmedQuery.length > 0 &&
            items.some(
                (item) =>
                    item.label.trim().toLowerCase() ===
                    trimmedQuery.toLowerCase(),
            ),
    );

    const showCreate = $derived(
        onCreate !== undefined && trimmedQuery.length > 0 && !exactMatch,
    );

    async function runCreate(): Promise<void> {
        if (!onCreate || trimmedQuery.length === 0) return;
        const query = trimmedQuery;
        open = false;
        searchValue = "";
        await onCreate(query);
    }

    function handleInput(e: Event & { currentTarget: HTMLInputElement }) {
        const t = e.currentTarget.value;
        searchValue = t;
        inputValue = t;
    }

    function handleOpenChange(newOpen: boolean) {
        onOpenChange?.(newOpen);
        searchValue = "";
        if (!newOpen) {
            syncInputFromValue();
        }
    }

    const mergedRootProps = $derived(
        mergeProps(restProps, {
            onOpenChange: handleOpenChange,
        }) as unknown as ComboboxRootSpread,
    );
    const mergedInputProps = $derived(
        mergeProps(
            {
                autocomplete: "off",
                ...(field?.controlId() ? { id: field.controlId() } : {}),
                ...(effectiveRequired !== undefined ? { required: effectiveRequired } : {}),
            },
            inputProps,
            { oninput: handleInput },
        ),
    );

    function readSpacingXsPx(): number {
        if (typeof document === "undefined") return 4;
        const raw = getComputedStyle(document.documentElement)
            .getPropertyValue("--spacing-xs")
            .trim();
        const parsed = Number.parseFloat(raw);
        return Number.isFinite(parsed) ? parsed : 4;
    }

    const mergedContentProps = $derived.by(() => {
        void keyboardInset;
        return mergeProps(
            { collisionPadding: readSpacingXsPx() },
            contentProps,
        ) as WithoutChildrenOrChild<Combobox.ContentProps>;
    });

    $effect(() => {
        if (!open || typeof window === "undefined") return;
        const viewport = window.visualViewport;
        const sync = () => {
            keyboardInset = viewport
                ? keyboardOverlapPx({
                        innerHeight: window.innerHeight,
                        offsetTop: viewport.offsetTop,
                        height: viewport.height,
                    })
                : 0;
        };
        sync();
        viewport?.addEventListener("resize", sync);
        viewport?.addEventListener("scroll", sync);
        window.addEventListener("resize", sync);
        return () => {
            viewport?.removeEventListener("resize", sync);
            viewport?.removeEventListener("scroll", sync);
            window.removeEventListener("resize", sync);
        };
    });
</script>

<!--
  Destructuring (required for bindable) and discriminated unions don't play well together,
  so we cast the value to `never` to avoid type errors here. However, on the consumer
  side, the component will still be type-checked correctly.
  -->
<div class="combobox">
    <Combobox.Root
        bind:value={value as never}
        bind:open
        {...{
            ...mergedRootProps,
            type,
            items,
            inputValue,
        } as unknown as Combobox.RootProps}
    >
        <Combobox.Input
            class="combobox-input"
            data-field
            data-view={view}
            {...mergedInputProps}
            aria-invalid={effectiveAriaInvalid}
            aria-describedby={effectiveAriaDescribedBy}
        />
        <Combobox.Trigger
            class="combobox-trigger"
            aria-label={triggerLabel}
            {@attach tooltip(triggerLabel)}
        >
            <DownIcon />
        </Combobox.Trigger>
        <Combobox.Portal to={portalTarget}>
            <Combobox.Content
                {...mergedContentProps}
                data-combobox-portal="true"
            >
                <Combobox.Viewport class="combobox-viewport">
                    {#each filteredItems as item, i (i + item.value)}
                        <Combobox.Item
                            value={item.value}
                            label={item.label}
                            {...item.disabled !== undefined ? { disabled: item.disabled } : {}}
                        >
                            {#snippet children({ selected })}
                                {#if item.icon}
                                    {const Icon = $derived(item.icon)}
                                    <Icon />
                                {/if}
                                <span class="combobox-item-label"
                                    >{item.label}</span
                                >
                                {#if selected}
                                    <CheckIcon />
                                {/if}
                            {/snippet}
                        </Combobox.Item>
                    {:else}
                        <span class="combobox-empty">{emptyLabel}</span>
                    {/each}
                    {#if showCreate}
                        <div class="combobox-create">
                            <Button
                                label={`${createLabel} "${trimmedQuery}"`}
                                variant="transparent"
                                alignLeft
                                fullWidth
                                onclick={() => void runCreate()}
                            />
                        </div>
                    {/if}
                </Combobox.Viewport>
            </Combobox.Content>
        </Combobox.Portal>
    </Combobox.Root>
</div>

{#if ownsError}
    <Error error={fieldError} id={errorId} role="alert" />
{/if}

<style>
    .combobox {
        position: relative;
        display: flex;
        align-items: center;
        width: 100%;
    }

    /* form chrome + focus: styles/src/field.css (`data-field` on Input) */
    :global(.combobox-input) {
        all: unset;
        box-sizing: border-box;
        font-family: var(--font-family);
        font-size: var(--font-size-md);
        font-weight: var(--font-weight-normal);
        color: var(--color-text-primary);
        width: 100%;
        min-width: 0;
        &[data-view="cell"] {
            height: var(--height-row);
        }
        &[data-view="card"] {
            height: var(--height-field-card);
        }
    }

    /* Beat shared `padding` shorthand so the chevron keeps room. */
    :global(.combobox-input[data-field][data-view]) {
        padding-right: calc(
            var(--spacing-sm) + var(--icon-size-default) + var(--spacing-xs)
        );
    }

    .combobox :global(.combobox-input::placeholder) {
        color: var(--color-text-secondary);
    }

    .combobox :global(.combobox-trigger) {
        position: absolute;
        right: var(--spacing-sm);
        top: 50%;
        transform: translateY(-50%);
        padding: 0;
        background: none;
        border: none;
        cursor: pointer;
        color: var(--color-text-secondary);
        display: flex;
        align-items: center;
        justify-content: center;
        border: var(--border-width) solid transparent;
        border-radius: var(--border-radius);
        &:focus-visible {
            border-color: var(--color-focus);
        }
    }

    :global(
            [data-bits-floating-content-wrapper]:has(
                    [data-combobox-portal="true"]
                )
        ) {
        min-width: 0 !important;
        max-width: min(
            24em,
            var(
                --bits-floating-available-width,
                calc(100vw - 2 * var(--spacing-xs))
            )
        );
    }

    /* Shared list chrome: styles/src/bits-listbox.css */
    :global([data-combobox-content]),
    :global([data-bits-combobox-content]) {
        min-width: min(20em, 100%);
        width: max(var(--bits-combobox-anchor-width), 20em);
        max-width: 100%;
    }

    /* Component sizing overrides the shared list item base. */
    :global([data-combobox-item]),
    :global([data-bits-combobox-item]) {
        min-width: 0;
        height: var(--height-button);
        padding: var(--padding-button);
    }

    /*
     * Bits UI hides viewport scrollbars with equal !important rules; the local
     * class raises specificity so thin scrollbars win when the list overflows.
     */
    :global([data-combobox-viewport].combobox-viewport),
    :global(.combobox-viewport) {
        min-width: 100%;
        min-height: 0;
        scrollbar-width: thin !important;
        scrollbar-color: var(--color-border) transparent !important;
        -ms-overflow-style: auto !important;
    }

    :global([data-combobox-viewport].combobox-viewport::-webkit-scrollbar) {
        display: block !important;
        width: 0.5em;
    }

    :global([data-combobox-viewport].combobox-viewport::-webkit-scrollbar-thumb) {
        background-color: var(--color-border);
        border-radius: var(--border-radius);
    }

    .combobox-item-label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .combobox-empty {
        display: block;
        padding: var(--padding-button);
        color: var(--color-text-secondary);
        font-size: var(--font-size-sm);
    }

    .combobox-create {
        padding-top: var(--spacing-xs);
        border-top: var(--border-default);
    }
</style>
