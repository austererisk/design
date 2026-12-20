import { getContext, setContext } from "svelte";

type PortalTargetGetter = () => Element | null;

const dialogPortalTargetKey = Symbol("dialog-portal-target");

/**
 * Share a native dialog element with descendant popup portals.
 * Portaled content must live inside the dialog so it renders in the top layer.
 */
export function setDialogPortalTarget(getTarget: PortalTargetGetter): void {
	setContext(dialogPortalTargetKey, getTarget);
}

export function getDialogPortalTarget(): PortalTargetGetter | undefined {
	return getContext<PortalTargetGetter | undefined>(dialogPortalTargetKey);
}
