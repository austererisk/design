<script lang="ts">
	import { untrack } from "svelte";
	import type { FieldViewType } from '../../lib/types/ui.js';
	import type { HTMLInputAttributes } from "svelte/elements";
	import Error from "../Error.svelte";
	import { getFieldContext, joinIds } from "../../lib/helpers/fieldContext.js";

	type Props = {
		name: string;
		value: string | undefined;
		placeholder?: string | undefined;
		disabled?: boolean | undefined;
		readonly?: boolean | undefined;
		/**
		 * When true, `value` is live-controlled (filters, confirm dialogs).
		 * Default false: seed a local draft once (blur-to-save). Parent must
		 * remount (e.g. `{#key documentId}`) when the node changes — live
		 * `value` echoes after mutate must not rewrite the input.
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
		"aria-invalid"?: HTMLInputAttributes["aria-invalid"] | undefined;
		"aria-describedby"?: string | undefined;
		/** Autocomplete token forwarded to the input; defaults to `off`. Pass an explicit token only when needed. */
		autocomplete?: HTMLInputAttributes["autocomplete"] | undefined;
		/** Input type; defaults to text. */
		type?: HTMLInputAttributes["type"] | undefined;
		/** Field-level validation message. */
		error?: string | undefined;
		[key: string]: unknown;
	};

	const {
		view = "form",
		value,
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
		type = "text",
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

	// Uncontrolled draft — never sync from live `value` after mount.
	let draft = $state(untrack(() => value ?? ""));
</script>

{#if controlled}
	<input
		{...restProps}
		{type}
		{name}
		id={resolvedId}
		required={effectiveRequired}
		{placeholder}
		{disabled}
		{readonly}
		value={value ?? ""}
		aria-label={ariaLabel}
		aria-invalid={effectiveAriaInvalid}
		aria-describedby={effectiveAriaDescribedBy}
		data-field
		data-view={view}
		{autocomplete}
		onblur={(e) => onblur?.(e)}
		onfocus={(e) => onfocus?.(e)}
		onchange={(e) => onchange?.(e)}
		oninput={(e) => oninput?.(e)}
	/>
{:else}
	<input
		{...restProps}
		{type}
		{name}
		id={resolvedId}
		required={effectiveRequired}
		{placeholder}
		{disabled}
		{readonly}
		bind:value={draft}
		aria-label={ariaLabel}
		aria-invalid={effectiveAriaInvalid}
		aria-describedby={effectiveAriaDescribedBy}
		data-field
		data-view={view}
		{autocomplete}
		onblur={(e) => onblur?.(e)}
		onfocus={(e) => onfocus?.(e)}
		onchange={(e) => onchange?.(e)}
		oninput={(e) => oninput?.(e)}
	/>
{/if}

{#if ownsError}
	<Error {error} id={errorId} role="alert" />
{/if}

<style>
	input {
		all: unset;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		gap: var(--spacing-sm);
		font-family: var(--font-family);
		font-size: var(--font-size-md);
		&:focus-visible {
			border-color: var(--color-focus);
		}

		/* form / cell / focus chrome: styles/src/field.css */
		&[data-view="form"] {
			width: 100%;
		}

		&[data-view="cell"] {
			display: block;
			width: 100%;
			height: 100%;
			min-height: var(--height-row);
		}

		&[data-view="card"] {
			height: var(--height-field-card);
		}
	}
</style>
