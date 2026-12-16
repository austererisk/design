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

/** Legacy key from the checkbox-based auto mode (removed after migrate). */
const TIMEZONE_AUTO_KEY = "timezone-auto";

/**
 * Persisted preference: `"Auto"` or an IANA zone from {@link timezones}.
 * Default `"Auto"`.
 */
export const timezonePreferenceStore = new PersistedState<TimezoneType>("timezone", TIMEZONE_AUTO, {
  storage: "local",
});

let preferenceMigrated = false;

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

/** True when a missing `timezone-auto` key should keep a legacy non-UTC pick. */
export function shouldMigrateAutoToManual(
  autoKeyPresent: boolean,
  currentTimezone: string,
): boolean {
  return !autoKeyPresent && currentTimezone !== "UTC" && !isTimezoneAuto(currentTimezone);
}

/**
 * Collapse legacy `timezone` + `timezone-auto` into a single preference.
 * Auto flag true / default UTC → `"Auto"`; manual pick kept as IANA.
 */
function migrateTimezonePreference(): void {
  if (preferenceMigrated) return;
  preferenceMigrated = true;
  if (typeof localStorage === "undefined") return;

  const autoKeyPresent = localStorage.getItem(TIMEZONE_AUTO_KEY) !== null;
  const autoFlag = localStorage.getItem(TIMEZONE_AUTO_KEY);
  const current = timezonePreferenceStore.current;

  if (isTimezoneAuto(current)) {
    localStorage.removeItem(TIMEZONE_AUTO_KEY);
    return;
  }

  if (autoFlag === "true") {
    timezonePreferenceStore.current = TIMEZONE_AUTO;
  } else if (autoFlag === "false") {
    // Keep stored IANA.
  } else if (!shouldMigrateAutoToManual(autoKeyPresent, current)) {
    // Missing auto key + UTC (or already Auto) → prefer Auto as the new default.
    timezonePreferenceStore.current = TIMEZONE_AUTO;
  }

  localStorage.removeItem(TIMEZONE_AUTO_KEY);
}

/** Set preference to `"Auto"` or a supported IANA zone. */
export function setTimezone(value: string): void {
  migrateTimezonePreference();
  if (isTimezoneAuto(value)) {
    timezonePreferenceStore.current = TIMEZONE_AUTO;
    return;
  }
  const supported = findSupportedTimezone(value);
  if (!supported || isTimezoneAuto(supported)) return;
  timezonePreferenceStore.current = supported;
}

/**
 * Migrate legacy keys. Auto preference resolves live — no session browser sync.
 * Kept for root layout call sites.
 */
export function setInitialTimezone(): void {
  migrateTimezonePreference();
}
