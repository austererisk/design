import {
    parseDate,
    parseDateTime,
    toCalendarDate,
    toZoned,
    type ZonedDateTime,
} from "@internationalized/date";

function pad2(value: number): string {
    return String(value).padStart(2, "0");
}

/** Parse a stored date or local datetime string into a zoned value. */
export function zonedFromStoredDate(
    value: string,
    timezone: string,
): ZonedDateTime | undefined {
    if (!value.trim() || !timezone) return undefined;
    try {
        if (value.includes("T")) {
            return toZoned(parseDateTime(value), timezone) as ZonedDateTime;
        }
        return toZoned(parseDate(value), timezone) as ZonedDateTime;
    } catch {
        return undefined;
    }
}

/** Local date string (`YYYY-MM-DD`) from a zoned value. */
export function calendarDateString(value: ZonedDateTime): string {
    return toCalendarDate(value).toString();
}

/** Local datetime string (`YYYY-MM-DDTHH:mm`) from a zoned value. */
export function localDateTimeString(value: ZonedDateTime): string {
    return `${value.year}-${pad2(value.month)}-${pad2(value.day)}T${pad2(value.hour)}:${pad2(value.minute)}`;
}
