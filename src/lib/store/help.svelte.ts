type HelpOpenRequest = {
  docId: string;
  hash?: string | undefined;
};

type HelpOpener = (request: HelpOpenRequest) => void;

let opener: HelpOpener | undefined;

/** Apps register a modal or browser opener for contextual help documents. */
export function registerHelpOpener(fn: HelpOpener | undefined) {
  opener = fn;
}

/** Open contextual help without navigating away from the current screen. */
export function openHelpDoc(request: HelpOpenRequest) {
  opener?.(request);
}
