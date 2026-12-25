import { cubicInOut } from "svelte/easing";
import type {
  FadeParams,
  ScaleParams,
  TransitionConfig,
} from "svelte/transition";

/** Default transition duration (ms), aligned with `--transition-view-duration`. */
export const defaultTransitionTime = 120;

/** CSS timing string using the shared motion tokens. */
export const defaultCssTransition = "var(--transition-view-duration) var(--transition-view-easing)";

function prefersReducedMotion(): boolean {
  if (typeof matchMedia === "function") {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  return false;
}

export const defaultFade = {
  get duration() {
    return prefersReducedMotion() ? 0 : defaultTransitionTime;
  },
  easing: cubicInOut,
} satisfies FadeParams;

export const defaultScale = {
  get duration() {
    return prefersReducedMotion() ? 0 : defaultTransitionTime;
  },
  easing: cubicInOut,
  get start() {
    return prefersReducedMotion() ? 1 : 0.95;
  },
} satisfies ScaleParams;

type AsideSlideParams = {
  delay?: number;
  duration?: number;
  easing?: (t: number) => number;
};

/**
 * Slide a right-docked panel in/out via `translateX` (not width clipping).
 * Use for mount/unmount; pair with CSS width transition for compact ↔ expanded.
 */
export function asideSlide(
  _node: Element,
  { delay = 0, duration = defaultTransitionTime, easing = cubicInOut }: AsideSlideParams = {},
): TransitionConfig {
  const reduced = prefersReducedMotion();

  return {
    delay: reduced ? 0 : delay,
    duration: reduced ? 0 : duration,
    easing,
    css: reduced ? () => "" : (t) => `transform: translateX(${(1 - t) * 100}%);`,
  };
}

type PanelSlideParams = {
  delay?: number;
  duration?: number;
  easing?: (t: number) => number;
  /**
   * Closed vertical offset in px. Negative = enter from above (dropdowns).
   */
  offsetY?: number;
};

/**
 * Fade + vertical slide for floating / drop-down panels (Popover, DropdownMenu).
 * Same duration/easing as {@link asideSlide}
 * and {@link defaultCssTransition}.
 */
export function panelSlide(
  _node: Element,
  {
    delay = 0,
    duration = defaultTransitionTime,
    easing = cubicInOut,
    offsetY = -8,
  }: PanelSlideParams = {},
): TransitionConfig {
  const reduced = prefersReducedMotion();

  return {
    delay: reduced ? 0 : delay,
    duration: reduced ? 0 : duration,
    easing,
    css: reduced
      ? () => ""
      : (t) => `opacity: ${t}; transform: translateY(${(1 - t) * offsetY}px);`,
  };
}
