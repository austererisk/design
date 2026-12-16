/**
 * IANA timezones via `Intl.supportedValuesOf("timeZone")` — no static catalog.
 *
 * `short` is visual-only (DateField chrome, etc.) from ICU `timeZoneName: "short"`.
 * Never pass `short` to `@internationalized/date` / `toZoned` / storage. Prefer `long`.
 */

type TimezoneEntry = {
	long: string;
	short: string;
};

/** First picker entry — follow the device zone (`timezoneStore`). */
export const TIMEZONE_AUTO_LONG = "Auto" as const;

/**
 * `"Auto"` or an IANA id. Prefer validating with {@link isValidTimeZone} /
 * {@link findTimezoneLong} rather than a closed string union — ICU zone data
 * grows over time.
 */
export type TimezoneLong = string;

/** True when ICU accepts `iana` as a `timeZone` option (includes some aliases). */
export function isValidTimeZone(iana: string): boolean {
	if (iana === TIMEZONE_AUTO_LONG) return true;
	try {
		Intl.DateTimeFormat(undefined, { timeZone: iana });
		return true;
	} catch {
		return false;
	}
}

/** Look up the display abbreviation for an IANA id (or Auto). */
export function timezoneShort(long: string): string {
	if (long === TIMEZONE_AUTO_LONG) return TIMEZONE_AUTO_LONG;
	try {
		const parts = new Intl.DateTimeFormat("en-US", {
			timeZone: long,
			timeZoneName: "short",
		}).formatToParts(new Date());
		return parts.find((part) => part.type === "timeZoneName")?.value ?? long;
	} catch {
		return long;
	}
}

function buildEntries(): readonly TimezoneEntry[] {
	return [
		{ long: TIMEZONE_AUTO_LONG, short: TIMEZONE_AUTO_LONG },
		...Intl.supportedValuesOf("timeZone").map((long) => ({
			long,
			short: timezoneShort(long),
		})),
	];
}

/** Auto + canonical IANA zones (picker order: Auto, then ICU order). */
export const timezones: readonly TimezoneEntry[] = buildEntries();

const canonicalLongs = new Set(timezones.map((tz) => tz.long));

/** Resolve a preference / browser zone to a known long id (or undefined). */
export function findTimezoneLong(iana: string): TimezoneLong | undefined {
	if (iana === TIMEZONE_AUTO_LONG) return TIMEZONE_AUTO_LONG;
	if (canonicalLongs.has(iana)) return iana;
	// Legacy alias still accepted by ICU but not in supportedValuesOf.
	if (isValidTimeZone(iana)) return iana;
	return undefined;
}

/** SelectField items: value/label use the IANA `long` id (settings, etc.). */
export const timezonesMap = timezones.map((tz) => ({
	value: tz.long,
	label: tz.long,
}));

/**
 * DateField timezone items: trigger shows `short`, dropdown lists `long`.
 * Omits `Auto` — entry values always use a concrete IANA id.
 */
export const dateFieldTimezonesMap = timezones
	.filter((tz) => tz.long !== TIMEZONE_AUTO_LONG)
	.map((tz) => ({
		value: tz.long,
		label: tz.long,
		triggerLabel: tz.short,
	}));
