import type { TimezoneType } from '../types/timezone.js';
import { PersistedState } from "runed";
import {
  findTimezoneLong,
  TIMEZONE_AUTO_LONG,
  timezones,
} from '../constants/timezones.js';
import { getLocalTimeZone } from "@internationalized/date";

/** First entry in {@link timezones} — follow the device zone. */
export const TIMEZONE_AUTO = TIMEZONE_AUTO_LONG;

function normalizeTimezonePreference(value: unknown): TimezoneType {
  if (typeof value === "string" && findTimezoneLong(value)) {
    return value as TimezoneType;
  }
  return TIMEZONE_AUTO;
}

function deserializeTimezone(raw: string): TimezoneType {
  try {
    return normalizeTimezonePreference(JSON.parse(raw));
  } catch {
    return normalizeTimezonePreference(raw.trim());
  }
}

/**
 * Persisted preference: `"Auto"` or an IANA zone from {@link timezones}.
 * Default `"Auto"`.
 */
export const timezonePreferenceStore = new PersistedState<TimezoneType>("timezone", TIMEZONE_AUTO, {
  storage: "local",
  serializer: {
    serialize: (value) => JSON.stringify(value),
    deserialize: deserializeTimezone,
  },
});

export function isTimezoneAuto(value: string = timezonePreferenceStore.current): boolean {
  return value === TIMEZONE_AUTO;
}

export function findSupportedTimezone(
  iana: string,
  supported: readonly { long: string }[] = timezones,
): TimezoneType | undefined {
  if (supported !== timezones) {
    return supported.find((tz) => tz.long === iana)?.long as TimezoneType | undefined;
  }
  return findTimezoneLong(iana) as TimezoneType | undefined;
}

/**
 * Resolve a preference to an IANA zone for `@internationalized/date` and formatting.
 * `"Auto"` → browser zone when supported, else `"UTC"`.
 */
export function resolveTimezone(
  preference: string = timezonePreferenceStore.current,
  browserIana: string = getLocalTimeZone(),
): TimezoneType {
  if (isTimezoneAuto(preference)) {
    return findSupportedTimezone(browserIana) ?? ("UTC" as TimezoneType);
  }
  return findSupportedTimezone(preference) ?? ("UTC" as TimezoneType);
}

/**
 * Effective IANA timezone for date/time APIs.
 * When preference is `"Auto"`, follows the device; otherwise the chosen zone.
 */
export const timezoneStore = {
  get current(): TimezoneType {
    return resolveTimezone();
  },
};

/** Set preference to `"Auto"` or a supported IANA zone. */
export function setTimezone(value: string): void {
  if (isTimezoneAuto(value)) {
    timezonePreferenceStore.current = TIMEZONE_AUTO;
    return;
  }
  const supported = findSupportedTimezone(value);
  if (!supported || isTimezoneAuto(supported)) return;
  timezonePreferenceStore.current = supported;
}

/**
 * Normalize the persisted preference once on startup.
 * Kept for root layout call sites.
 */
export function setInitialTimezone(): void {
  if (typeof window === "undefined") return;
  const current = timezonePreferenceStore.current;
  const normalized = normalizeTimezonePreference(current);
  if (normalized !== current) {
    timezonePreferenceStore.current = normalized;
  }
}
