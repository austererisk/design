import { PersistedState } from "runed";
import { THEME_OPTIONS, type ThemeTypes, type UnpluginIcon } from '../types/ui.js';

// Icons
import SunIcon from "@tabler/icons-svelte-runes/icons/sun";
import MoonIcon from "@tabler/icons-svelte-runes/icons/moon";
import DevicesIcon from "@tabler/icons-svelte-runes/icons/devices";

const THEME_KEY = "theme";

const VALID_THEME = new Set<string>(THEME_OPTIONS);

function normalizeTheme(value: unknown): (typeof THEME_OPTIONS)[number] {
  if (typeof value === "string" && VALID_THEME.has(value)) {
    return value as (typeof THEME_OPTIONS)[number];
  }
  return "system";
}

/** Deserialize a string from localStorage; invalid values become `"system"`. */
function deserializeTheme(raw: string): (typeof THEME_OPTIONS)[number] {
  try {
    return normalizeTheme(JSON.parse(raw));
  } catch {
    return normalizeTheme(raw.trim());
  }
}

function getSystemPreference(): "light" | "dark" {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getEffectiveTheme(preference: ThemeTypes): "light" | "dark" {
  if (preference === "system" || !preference) {
    return getSystemPreference();
  }
  return preference;
}

class ThemeStore extends PersistedState<ThemeTypes> {
  constructor() {
    super(THEME_KEY, "system", {
      storage: "local",
      serializer: {
        serialize: (value) => JSON.stringify(value),
        deserialize: deserializeTheme,
      },
    });
  }

  get effective(): "light" | "dark" {
    return getEffectiveTheme(this.current);
  }

  setTheme(theme: ThemeTypes) {
    this.current = normalizeTheme(theme);
    this.apply();
  }

  toggleTheme() {
    const cycle = ["system", ...THEME_OPTIONS.filter((t) => t !== "system")] as const;
    const i = cycle.indexOf(this.current ?? "system");
    this.current = cycle[(i + 1) % cycle.length];
    this.apply();
  }

  getIcon(): UnpluginIcon {
    if (this.current === "light") return SunIcon;
    if (this.current === "dark") return MoonIcon;
    return DevicesIcon;
  }

  apply() {
    if (typeof document === "undefined") return;
    document.documentElement.setAttribute("data-theme", this.effective);
  }
}

export const themeStore = new ThemeStore();

let cleanupThemeListener: (() => void) | undefined;

export function setInitialTheme(): () => void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }

  cleanupThemeListener?.();
  cleanupThemeListener = undefined;
  themeStore.apply();

  if (typeof window.matchMedia !== "function") {
    return () => {};
  }

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleChange = () => {
    if (themeStore.current === "system" || !themeStore.current) {
      themeStore.apply();
    }
  };
  mediaQuery.addEventListener("change", handleChange);

  const cleanup = () => {
    mediaQuery.removeEventListener("change", handleChange);
    if (cleanupThemeListener === cleanup) {
      cleanupThemeListener = undefined;
    }
  };
  cleanupThemeListener = cleanup;
  return cleanup;
}
