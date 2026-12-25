import { getContext, setContext } from "svelte";

export type FieldContext = {
	controlId: () => string;
	label: () => string | undefined;
	descriptionId: () => string | undefined;
	error: () => string | undefined;
	errorId: () => string | undefined;
	required: () => boolean;
};

const fieldContextKey = Symbol("field-context");

export function setFieldContext(context: FieldContext): void {
	setContext(fieldContextKey, context);
}

export function getFieldContext(): FieldContext | undefined {
	return getContext<FieldContext | undefined>(fieldContextKey);
}

export function joinIds(...ids: Array<string | null | undefined>): string | undefined {
	const tokens = [
		...new Set(
			ids.flatMap((id) => id?.split(/\s+/).filter(Boolean) ?? []),
		),
	];
	return tokens.length > 0 ? tokens.join(" ") : undefined;
}
