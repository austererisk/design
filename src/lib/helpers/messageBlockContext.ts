import { getContext, setContext } from "svelte";
import type { SeverityTypes } from "../types/ui.js";

const MESSAGE_BLOCK_CONTEXT = Symbol("message-block");

export type MessageBlockButtonStyle = {
	readonly severity: SeverityTypes;
};

export function setMessageBlockButtonStyle(style: MessageBlockButtonStyle): void {
	setContext(MESSAGE_BLOCK_CONTEXT, style);
}

export function getMessageBlockButtonStyle(): MessageBlockButtonStyle | undefined {
	return getContext<MessageBlockButtonStyle | undefined>(MESSAGE_BLOCK_CONTEXT);
}
