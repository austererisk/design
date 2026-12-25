const MOBILE_SHELL_QUERY = "(max-width: 1024px)";

/** Track whether the shell is in its mobile/tablet breakpoint. */
export function useMobileShell(): () => boolean {
  let mobile = $state(false);

  $effect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const media = window.matchMedia(MOBILE_SHELL_QUERY);
    mobile = media.matches;
    const update = () => {
      mobile = media.matches;
    };
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  });

  return () => mobile;
}
