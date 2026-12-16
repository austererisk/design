import { cubicInOut } from "svelte/easing";
import type {
  FadeParams,
  ScaleParams,
  TransitionConfig,
} from "svelte/transition";

/** Default transition duration (ms) for enter/exit and layout size changes. */
export const defaultTransitionTime = 200;

/** CSS timing string matching {@link defaultTransitionTime} + ease-in-out. */
export const defaultCssTransition = `${defaultTransitionTime}ms ease-in-out`;

export const defaultFade = {
  duration: defaultTransitionTime,
  easing: cubicInOut,
} satisfies FadeParams;

export const defaultScale = {
  duration: defaultTransitionTime,
  easing: cubicInOut,
  start: 0.95,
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
  const reduced =
    typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  return {
    delay,
    duration: reduced ? 0 : duration,
    easing,
    css: (t) => `transform: translateX(${(1 - t) * 100}%);`,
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
  const reduced =
    typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  return {
    delay,
    duration: reduced ? 0 : duration,
    easing,
    css: (t) =>
      `opacity: ${t}; transform: translateY(${(1 - t) * offsetY}px);`,
  };
}
