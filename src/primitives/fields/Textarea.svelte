<script lang="ts">
	import { untrack } from "svelte";
	import type { FieldViewType } from "../../lib/types/ui.js";
	import type { HTMLTextareaAttributes } from "svelte/elements";
	import Error from "../Error.svelte";
	import { getFieldContext, joinIds } from "../../lib/helpers/fieldContext.js";

	type Props = {
		name: string;
		value: string | undefined;
		rows?: number | undefined;
		placeholder?: string | undefined;
		disabled?: boolean | undefined;
		readonly?: boolean | undefined;
		/**
		 * When true, `value` is live-controlled. Default false: seed a local
		 * draft once. See TextField.
		 */
		controlled?: boolean | undefined;
		onblur?: ((e: Event) => void) | undefined;
		onfocus?: ((e: Event) => void) | undefined;
		onchange?: ((e: Event) => void) | undefined;
		oninput?: ((e: Event) => void) | undefined;
		view?: FieldViewType | undefined;
		id?: string | undefined;
		required?: boolean | undefined;
		"aria-label"?: string | undefined;
		"aria-invalid"?: HTMLTextareaAttributes["aria-invalid"] | undefined;
		"aria-describedby"?: string | undefined;
		/** Autocomplete token forwarded to the textarea; defaults to `off`. Pass an explicit token only when needed. */
		autocomplete?: HTMLTextareaAttributes["autocomplete"] | undefined;
		error?: string | undefined;
		[key: string]: unknown;
	};

	const {
		view = "form",
		value,
		rows = 4,
		controlled = false,
		onblur,
		onfocus,
		onchange,
		oninput,
		name,
		placeholder,
		disabled,
		readonly,
		id,
		required,
		"aria-label": ariaLabel,
		"aria-invalid": ariaInvalid,
		"aria-describedby": ariaDescribedBy,
		autocomplete = "off",
		error,
		...restProps
	}: Props = $props();

	const uid = $props.id();
	const field = getFieldContext();
	const resolvedId = $derived(id ?? field?.controlId());
	const fieldError = $derived(field?.error() ?? error);
	const ownsError = $derived(field?.error() === undefined);
	const effectiveRequired = $derived(required ?? field?.required());
	const effectiveAriaInvalid = $derived(fieldError ? true : ariaInvalid);
	const errorId = $derived(
		fieldError
			? (field?.errorId() ?? `${resolvedId ?? name ?? uid}-error`)
			: undefined
	);
	const describedById = $derived(field?.descriptionId());
	const effectiveAriaDescribedBy = $derived(
		fieldError
			? joinIds(ariaDescribedBy, describedById, errorId)
			: joinIds(ariaDescribedBy, describedById)
	);
	let draft = $state(untrack(() => value ?? ""));
</script>

{#if controlled}
	<textarea
		{...restProps}
		{name}
		id={resolvedId}
		required={effectiveRequired}
		{rows}
		{placeholder}
		{disabled}
		{readonly}
		value={value ?? ""}
		aria-label={ariaLabel}
		aria-invalid={effectiveAriaInvalid}
		aria-describedby={effectiveAriaDescribedBy}
		data-field
		data-field-layout="grow"
		data-view={view}
		{autocomplete}
		onblur={(e) => onblur?.(e)}
		onfocus={(e) => onfocus?.(e)}
		onchange={(e) => onchange?.(e)}
		oninput={(e) => oninput?.(e)}
	></textarea>
{:else}
	<textarea
		{...restProps}
		{name}
		id={resolvedId}
		required={effectiveRequired}
		{rows}
		{placeholder}
		{disabled}
		{readonly}
		bind:value={draft}
		aria-label={ariaLabel}
		aria-invalid={effectiveAriaInvalid}
		aria-describedby={effectiveAriaDescribedBy}
		data-field
		data-field-layout="grow"
		data-view={view}
		{autocomplete}
		onblur={(e) => onblur?.(e)}
		onfocus={(e) => onfocus?.(e)}
		onchange={(e) => onchange?.(e)}
		oninput={(e) => oninput?.(e)}
	></textarea>
{/if}

{#if ownsError}
	<Error {error} id={errorId} role="alert" />
{/if}

<style>
	textarea {
		all: unset;
		box-sizing: border-box;
		display: block;
		width: 100%;
		min-height: calc(var(--height-field) * 2);
		padding: var(--padding-field);
		padding-block: var(--spacing-sm);
		font-family: var(--font-family);
		font-size: var(--font-size-md);
		line-height: var(--line-height-prose);
		resize: vertical;
		&:focus-visible {
			border-color: var(--color-focus);
		}

		&[data-view="cell"] {
			width: 100%;
			height: 100%;
		}

		&[data-view="card"] {
			min-height: var(--height-field-card);
		}
	}
</style>
