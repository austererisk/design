<script lang="ts">
    import { DatePicker } from "bits-ui";
    import type { FieldViewType, SeverityTypes } from '../../lib/types/ui.js';
    import {
        findSupportedTimezone,
        timezoneStore,
    } from '../../lib/store/timezoneStore.js';
    import {
        CalendarDateTime,
        fromDate,
        toCalendarDate,
        today,
        toZoned,
        type DateValue,
        type ZonedDateTime,
    } from "@internationalized/date";
    import { localeStore } from '../../lib/store/locale.svelte.js';
    import { timezoneShort } from '../../lib/constants/timezones.js';
    import { tooltip } from '../../lib/helpers/tooltip.svelte.js';
    import type { TimezoneType } from '../../lib/types/timezone.js';
    import Spacer from "../Spacer.svelte";
    import Error from "../Error.svelte";
    import LeftIcon from "@tabler/icons-svelte-runes/icons/chevron-left";
    import RightIcon from "@tabler/icons-svelte-runes/icons/chevron-right";
    import CalendarIcon from "@tabler/icons-svelte-runes/icons/calendar";
    import type SelectFieldType from "./SelectField.svelte";

    type TzSelectItem = {
        value: string;
        label: string;
        triggerLabel?: string | undefined;
    };

    type Props = {
        name: string;
        value: ZonedDateTime | undefined;
        onchange: (value: ZonedDateTime) => void;
        view?: FieldViewType | undefined;
        /** `"day"`: date only. `"minute"`: date + time. */
        granularity?: "day" | "minute" | undefined;
        /** When set, used instead of `timezoneStore.current` for parse/format/`toZoned`. */
        timeZone?: string | undefined;
        /**
         * When true, show date + time segments (time may still be optional unless
         * `timeRequired`). Prefer over forcing `granularity="minute"` for forms
         * that follow field `rules.timeRequired` (see GeoTeams plan 0.1.10).
         */
        optionalTime?: boolean | undefined;
        /**
         * When true, time must be part of the value (no date-only / midnight collapse).
         * When false, midnight wall time collapses to `YYYY-MM-DD` on change.
         */
        timeRequired?: boolean | undefined;
        /**
         * When false, dates before today (entry TZ) are unavailable.
         * Default true (allow previous dates).
         */
        allowPrevious?: boolean | undefined;
        calendarLabel?: string | undefined;
        /** Field-level validation message (memory-bank/ui.md § Field Validation Errors). */
        error?: string | undefined;
        /** Text tone for the value — an overdue due date uses `error`. */
        color?: SeverityTypes | undefined;
        /** Accessible name and tooltip for the icon-only calendar trigger. */
        triggerLabel?: string | undefined;
    };

    const {
        name,
        value,
        onchange,
        view = "form",
        granularity = "minute",
        timeZone,
        optionalTime = false,
        timeRequired = false,
        allowPrevious = true,
        calendarLabel = "Due date",
        error,
        color = "default",
        triggerLabel = "Open calendar",
    }: Props = $props();

    const uid = $props.id();
    const errorId = $derived(error ? `${uid}-error` : undefined);

    let editableTimeZone = $state<TimezoneType>(timezoneStore.current);
    /** Short-code button until click — then SelectField + items mount. */
    let tzPickerReady = $state(false);
    let tzPickerOpen = $state(false);
    let TzSelectField = $state<typeof SelectFieldType | null>(null);
    let tzSelectItems = $state<TzSelectItem[] | null>(null);

    function zoneFromValue(raw: ZonedDateTime | undefined): string | undefined {
        return raw?.timeZone;
    }

    /** Existing values keep their stored zone; the account zone is only a default. */
    const valueTimeZone = $derived(zoneFromValue(value));
    const timezone = $derived(valueTimeZone ?? timeZone ?? editableTimeZone);
    const timezoneCode = $derived(timezoneShort(timezone));

    /** Time segments + short TZ: always for optional/required time modes, else granularity. */
    const showTime = $derived(
        timeRequired || optionalTime || granularity === "minute",
    );

    const effectiveGranularity = $derived<"day" | "minute">(
        showTime ? "minute" : "day",
    );

    /** Viewer zone decides "today"; the value zone only decides display. */
    const validationTimeZone = $derived(timeZone ?? timezoneStore.current);
    const minValue = $derived(
        allowPrevious || !timezone
            ? undefined
            : (toZoned(today(validationTimeZone), timezone) as ZonedDateTime),
    );

    function getValue(): ZonedDateTime | undefined {
        if (!value || !timezone) return undefined;
        try {
            return toZoned(value, timezone) as ZonedDateTime;
        } catch {
            return undefined;
        }
    }

    function setValue(newValue: DateValue | undefined) {
        if (!newValue || !timezone) return;
        if (!allowPrevious) {
            const cal = toCalendarDate(newValue);
            if (cal.compare(today(validationTimeZone)) < 0) return;
        }
        const zoned = toZoned(newValue, timezone) as ZonedDateTime;
        onchange(zoned);
    }

    function emitInTimeZone(newTz: string) {
        const next = findSupportedTimezone(newTz);
        if (!next) return;
        const current = getValue();
        if (!timeZone) editableTimeZone = next;
        if (!current) return;
        const wall = new CalendarDateTime(
            current.year,
            current.month,
            current.day,
            current.hour,
            current.minute,
            current.second,
            current.millisecond,
        );
        onchange(toZoned(wall, next) as ZonedDateTime);
    }

    const placeholder = $derived.by(() =>
        timezone ? fromDate(new Date(), timezone) : undefined,
    );
    const pickerValue = $derived(getValue());

    let tzPickerLoading = false;

    async function openTimezonePicker() {
        if (tzPickerLoading) return;
        if (!TzSelectField || !tzSelectItems) {
            tzPickerLoading = true;
            try {
                const [selectMod, tzMod] = await Promise.all([
                    import("./SelectField.svelte"),
                    import("../../lib/constants/timezones.js"),
                ]);
                TzSelectField = selectMod.default;
                tzSelectItems = tzMod.dateFieldTimezonesMap;
            } catch {
                return;
            } finally {
                tzPickerLoading = false;
            }
        }
        tzPickerReady = true;
        tzPickerOpen = true;
    }

    function onTimezonePickerOpenChange(open: boolean) {
        tzPickerOpen = open;
        if (!open) {
            tzPickerReady = false;
        }
    }
</script>

<DatePicker.Root
    weekdayFormat="short"
    fixedWeeks={true}
    granularity={effectiveGranularity}
    hideTimeZone={true}
    {...pickerValue !== undefined ? { value: pickerValue } : {}}
    onValueChange={setValue}
    {...minValue !== undefined ? { minValue } : {}}
    {...placeholder !== undefined ? { placeholder } : {}}
    {calendarLabel}
    locale={localeStore.current}
    disableDaysOutsideMonth={false}
>
    <div class="date-field-wrapper" data-field data-view={view} data-color={color}>
        <DatePicker.Input
            {name}
            data-date-field-input
            aria-invalid={error ? true : undefined}
            aria-describedby={errorId}
        >
            {#snippet children({ segments })}
                {#each segments as { part, value: segmentValue }, i (part + i)}
                    {#if part === "literal"}
                        <DatePicker.Segment {part}>
                            {segmentValue}
                        </DatePicker.Segment>
                    {:else}
                        <DatePicker.Segment {part}>
                            {segmentValue}
                        </DatePicker.Segment>
                    {/if}
                {/each}
                <Spacer />
                <span class="date-field-tz">
                    {#if tzPickerReady && TzSelectField && tzSelectItems}
                        <TzSelectField
                            view="cell"
                            fullWidth={false}
                            value={timezone}
                            onValueChange={emitInTimeZone}
                            items={tzSelectItems}
                            bind:open={tzPickerOpen}
                            onOpenChange={onTimezonePickerOpenChange}
                        />
                    {:else}
                        <button
                            type="button"
                            class="date-field-tz-code"
                            aria-label="Timezone {timezoneCode}"
                            onclick={openTimezonePicker}
                        >
                            {timezoneCode}
                        </button>
                    {/if}
                </span>
                <DatePicker.Trigger
                    id={`${uid}-trigger`}
                    class="date-field-calendar-trigger"
                    aria-label={triggerLabel}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={errorId}
                    {@attach tooltip(triggerLabel)}
                >
                    <CalendarIcon />
                </DatePicker.Trigger>
            {/snippet}
        </DatePicker.Input>
    </div>
    <DatePicker.Content
        sideOffset={6}
        class="date-field-popover"
        data-date-field-content="true"
    >
        <DatePicker.Calendar>
            {#snippet children({ months, weekdays })}
                <DatePicker.Header>
                    <DatePicker.PrevButton>
                        <LeftIcon />
                    </DatePicker.PrevButton>
                    <DatePicker.Heading />
                    <DatePicker.NextButton>
                        <RightIcon />
                    </DatePicker.NextButton>
                </DatePicker.Header>
                {#each months as month (month.value)}
                    <DatePicker.Grid>
                        <DatePicker.GridHead>
                            <DatePicker.GridRow>
                                {#each weekdays as day (day)}
                                    <DatePicker.HeadCell>
                                        {day.slice(0, 2)}
                                    </DatePicker.HeadCell>
                                {/each}
                            </DatePicker.GridRow>
                        </DatePicker.GridHead>
                        <DatePicker.GridBody>
                            {#each month.weeks as weekDates (weekDates)}
                                <DatePicker.GridRow>
                                    {#each weekDates as date (date)}
                                        <DatePicker.Cell
                                            {date}
                                            month={month.value}
                                        >
                                            <DatePicker.Day>
                                                {date.day}
                                            </DatePicker.Day>
                                        </DatePicker.Cell>
                                    {/each}
                                </DatePicker.GridRow>
                            {/each}
                        </DatePicker.GridBody>
                    </DatePicker.Grid>
                {/each}
            {/snippet}
        </DatePicker.Calendar>
    </DatePicker.Content>
</DatePicker.Root>

<Error {error} id={errorId} role="alert" />

<style>
    .date-field-wrapper {
        display: flex;
        align-items: center;
        width: 100%;
        box-sizing: border-box;
        font-size: var(--font-size-md);
        /* form / cell / focus chrome: styles/src/field.css */
        &[data-view="cell"] {
            height: var(--height-row);
        }
        /* Overdue due date — same signal as Inbox rows (GeoTeams 0.2.44). */
        &[data-color="error"] {
            color: var(--color-text-error);
        }
    }

    /* Short code by default; SelectField mounts only after click. */
    .date-field-tz {
        flex-shrink: 0;
        min-width: 0;
        margin-inline: var(--spacing-xs);
        display: inline-flex;
        align-items: center;
        line-height: 1;
    }

    .date-field-tz-code {
        all: unset;
        box-sizing: border-box;
        display: inline-flex;
        align-items: center;
        height: auto;
        max-width: 6em;
        cursor: pointer;
        color: var(--color-text-secondary);
        font-size: var(--font-size-md);
        line-height: 1;
        font-variant-numeric: tabular-nums;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        &:hover {
            opacity: var(--opacity-hover);
        }
        &:focus-visible {
            outline: 2px solid var(--color-focus);
            outline-offset: 2px;
        }
    }

    .date-field-tz :global([data-select-trigger]) {
        all: unset;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        min-width: 0;
        width: max-content;
        max-width: 6em;
        height: auto;
        padding: 0;
        cursor: pointer;
        color: var(--color-text-secondary);
        font-size: var(--font-size-md);
        line-height: 1;
        font-variant-numeric: tabular-nums;
        &:focus-visible {
            outline: 2px solid var(--color-focus);
            outline-offset: 2px;
        }
    }

    .date-field-tz :global([data-select-trigger] svg) {
        display: none;
    }

    .date-field-tz :global(.select-trigger-text) {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .date-field-wrapper :global([data-date-field-input]) {
        all: unset;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: var(--spacing-xs);
        width: 100%;
        line-height: 1;
        min-height: 0;
        &:focus-visible {
            outline: 2px solid var(--color-focus);
            outline-offset: 2px;
        }
    }

    .date-field-wrapper :global([data-segment]) {
        display: inline-flex;
        align-items: center;
        line-height: 1;
    }
    /* Same stacking as SelectField — above modal content/footer. */
    :global([data-date-field-content]),
    :global(.date-field-popover) {
        z-index: var(--z-index-dropdown);
    }

    :global([data-calendar-root]) {
        padding: var(--spacing-sm);
        border-radius: var(--border-radius);
        border: var(--border-default);
        background-color: var(--color-bg-secondary);
        box-shadow: var(--shadow-popover);
        width: 100%;
        display: flex;
        flex-direction: column;
    }
    :global([data-bits-day]) {
        font-size: var(--font-size-md);
        border-radius: var(--border-radius);
        height: var(--height-toggle);
        width: var(--height-toggle);
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        &:hover {
            background-color: var(--color-bg-hover);
            cursor: pointer;
        }
        &[data-outside-month] {
            color: var(--color-text-secondary);
        }
        &[data-today] {
            border: var(--border-width) solid var(--color-text-link);
            color: var(--color-text-link);
        }
        &[data-selected] {
            background-color: var(--color-bg-success);
            border: var(--border-width) solid var(--color-text-success);
            color: var(--color-text-success);
            font-weight: var(--font-weight-medium);
        }
        &[data-disabled] {
            opacity: var(--opacity-disabled);
            cursor: default;
            pointer-events: none;
        }
    }
    :global([data-calendar-header]) {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    .date-field-wrapper :global([data-popover-trigger].date-field-calendar-trigger) {
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        height: auto;
        width: auto;
        padding: 0;
        line-height: 1;
        color: var(--color-text-secondary);
        &:hover {
            opacity: var(--opacity-hover);
            color: var(--color-text-primary);
        }
        &:focus-visible {
            outline: 2px solid var(--color-focus);
            outline-offset: 2px;
        }
    }

    .date-field-wrapper :global([data-popover-trigger].date-field-calendar-trigger svg) {
        display: block;
        width: var(--icon-size-default);
        height: var(--icon-size-default);
    }

    :global([data-calendar-prev-button]),
    :global([data-calendar-next-button]) {
        all: unset;
        cursor: pointer;
        height: var(--height-button);
        width: var(--height-button);
        display: flex;
        align-items: center;
        justify-content: center;
        &:hover {
            opacity: var(--opacity-hover);
        }
        &:focus-visible {
            outline: 2px solid var(--color-focus);
            outline-offset: 2px;
        }
    }

    .date-field-wrapper :global(button[data-segment="trigger"]) {
        all: unset;
        &:focus-visible {
            outline: 2px solid var(--color-focus);
            outline-offset: 2px;
        }
    }
</style>
