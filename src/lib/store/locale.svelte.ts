import { defaultLocale } from '../constants/locales.js';
import type { LocaleType } from '../types/locale.js';
import { PersistedState } from "runed";

export const localeStore = new PersistedState<LocaleType>("locale", defaultLocale, {
  storage: "local",
});

export function setInitialLocale() {
  if (!localeStore.current) {
    localeStore.current = defaultLocale;
  }
}
