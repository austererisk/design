<script lang="ts">
    import type { Snippet } from "svelte";
    import { DropdownMenu, type WithoutChild } from "bits-ui";
    import { panelSlide } from '../lib/helpers/transitions.js';

    import Description from "./Description.svelte";
    import { getDialogPortalTarget } from '../lib/helpers/dialogPortalTarget.js';
    import { tooltip } from '../lib/helpers/tooltip.svelte.js';
    import type {
        DropdownMenuGroup,
        DropdownMenuItem,
        UnpluginIcon,
    } from '../lib/types/ui.js';

    type TriggerVariant = "button" | "icon" | "header";

    type TriggerProps = {
        icon?: UnpluginIcon | undefined;
        label?: string | undefined;
        variant?: TriggerVariant | undefined;
        hideLabel?: boolean | undefined;
        /** Icon/text color for `header` triggers. */
        color?: string | undefined;
        fullWidth?: boolean | undefined;
        disabled?: boolean | undefined;
        class?: string | undefined;
    };

    type Props = Omit<DropdownMenu.RootProps, "children"> & {
        items?: DropdownMenuItem[] | undefined;
        groups?: DropdownMenuGroup[] | undefined;
        contentProps?: WithoutChild<DropdownMenu.ContentProps> | undefined;
        align?: "start" | "center" | "end" | undefined;
        triggerProps: TriggerProps;
        trigger?: Snippet | undefined;
        itemLeading?: Snippet<[DropdownMenuItem]> | undefined;
    };

    let {
        open = $bindable(false),
        triggerProps,
        align = "start",
        items = [],
        groups,
        contentProps,
        trigger,
        itemLeading,
        ...restProps
    }: Props = $props();

    const variant = $derived(triggerProps.variant);
    const triggerLabel = $derived(triggerProps.label?.trim() || undefined);
    const iconOnly = $derived(
        Boolean(triggerProps.hideLabel || !triggerLabel),
    );
    const triggerStyle = $derived(
        triggerProps.color ? `color: ${triggerProps.color}` : undefined,
    );
    const dialogPortalTarget = getDialogPortalTarget();
    const portalTarget = $derived(dialogPortalTarget?.() ?? undefined);
</script>

{#snippet renderItemIcon(Icon: UnpluginIcon)}
    <Icon />
{/snippet}

{#snippet renderItemContent(item: DropdownMenuItem)}
    {#if itemLeading}
        {@render itemLeading(item)}
    {/if}
    <div class="v-stack-xs">
        {item.label}
        {#if item.description}
            <Description>{item.description}</Description>
        {/if}
    </div>
{/snippet}

{#snippet renderItem(item: DropdownMenuItem)}
    {#if item.items && item.items.length > 0}
        <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger
                data-severity={item.severity}
                disabled={item.disabled}
            >
                {#if item.icon}
                    {const Icon = $derived(item.icon)}
                    <Icon />
                {/if}
                {@render renderItemContent(item)}
            </DropdownMenu.SubTrigger>
            <DropdownMenu.Portal to={portalTarget}>
                <DropdownMenu.SubContent forceMount>
                    {#snippet child({ wrapperProps, props, open })}
                        {#if open}
                            <div {...wrapperProps}>
                                <div {...props} transition:panelSlide>
                                    {#each item.items as subItem, subIndex (item.label + subIndex)}
                                        {@render renderItem(subItem)}
                                    {/each}
                                </div>
                            </div>
                        {/if}
                    {/snippet}
                </DropdownMenu.SubContent>
            </DropdownMenu.Portal>
        </DropdownMenu.Sub>
    {:else if item.href && !item.disabled}
        <DropdownMenu.Item
            textValue={item.label}
            disabled={item.disabled}
            aria-current={item.active ? "page" : undefined}
            {...item.onclick ? { onSelect: item.onclick } : {}}
            {...item.severity !== undefined ? { "data-severity": item.severity } : {}}
            {...item.active ? { "data-active": "true" } : {}}
        >
            {#snippet child({ props })}
                <a {...props} href={item.href}>
                    {#if item.icon}
                        {@render renderItemIcon(item.icon)}
                    {/if}
                    {@render renderItemContent(item)}
                </a>
            {/snippet}
        </DropdownMenu.Item>
    {:else}
        <DropdownMenu.Item
            textValue={item.label}
            disabled={item.disabled}
            aria-current={item.active ? "page" : undefined}
            {...item.onclick ? { onSelect: item.onclick } : {}}
            {...item.severity !== undefined ? { "data-severity": item.severity } : {}}
            {...item.active ? { "data-active": "true" } : {}}
        >
            {#if item.icon}
                {@render renderItemIcon(item.icon)}
            {/if}
            {@render renderItemContent(item)}
        </DropdownMenu.Item>
    {/if}
{/snippet}

<DropdownMenu.Root bind:open {...restProps}>
    <DropdownMenu.Trigger
        data-variant={variant}
        data-full-width={triggerProps.fullWidth}
        disabled={triggerProps.disabled}
        style={triggerStyle}
        class={triggerProps.class}
        aria-label={iconOnly || trigger ? triggerLabel : undefined}
        {@attach tooltip(!trigger && iconOnly ? triggerLabel : undefined)}
    >
        {#if trigger}
            {@render trigger()}
        {:else}
            {#if triggerProps.icon}
                {const Icon = $derived(triggerProps.icon)}
                <Icon />
            {/if}
            {#if !triggerProps.hideLabel}
                {triggerLabel}
            {/if}
        {/if}
    </DropdownMenu.Trigger>
    <DropdownMenu.Portal to={portalTarget}>
        <DropdownMenu.Content {...contentProps} {align} forceMount>
            {#snippet child({ wrapperProps, props, open })}
                {#if open}
                    <div {...wrapperProps}>
                        <div {...props} transition:panelSlide>
                            {#if groups && groups.length > 0}
                                {#each groups as group, groupIndex (group.heading + groupIndex)}
                                    {#if groupIndex > 0}
                                        <DropdownMenu.Separator />
                                    {/if}
                                    <DropdownMenu.Group>
                                        <DropdownMenu.GroupHeading>
                                            <Description>{group.heading}</Description>
                                        </DropdownMenu.GroupHeading>
                                        {#each group.items as item, index (item.label + index)}
                                            {@render renderItem(item)}
                                        {/each}
                                    </DropdownMenu.Group>
                                {/each}
                            {:else}
                                <DropdownMenu.Group
                                    aria-label={triggerLabel}
                                >
                                    {#each items as item, index (item.label + index)}
                                        {@render renderItem(item)}
                                    {/each}
                                </DropdownMenu.Group>
                            {/if}
                        </div>
                    </div>
                {/if}
            {/snippet}
        </DropdownMenu.Content>
    </DropdownMenu.Portal>
</DropdownMenu.Root>
