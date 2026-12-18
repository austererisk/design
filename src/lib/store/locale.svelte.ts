import { defaultLocale, locales } from '../constants/locales.js';
import type { LocaleType } from '../types/locale.js';
import { PersistedState } from "runed";

const supportedLocales = new Set<string>(locales);

function normalizeLocale(value: unknown): LocaleType {
  if (typeof value === "string" && supportedLocales.has(value)) {
    return value as LocaleType;
  }
  return defaultLocale;
}

function deserializeLocale(raw: string): LocaleType {
  try {
    return normalizeLocale(JSON.parse(raw));
  } catch {
    return normalizeLocale(raw.trim());
  }
}

export const localeStore = new PersistedState<LocaleType>("locale", defaultLocale, {
  storage: "local",
  serializer: {
    serialize: (value) => JSON.stringify(value),
    deserialize: deserializeLocale,
  },
});

export function setInitialLocale() {
  const current = localeStore.current;
  const normalized = normalizeLocale(current);
  if (normalized !== current) {
    localeStore.current = normalized;
  }
}
