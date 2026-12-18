<script lang="ts">
	import { untrack } from "svelte";
	import type { FieldViewType } from '../../lib/types/ui.js';
	import type { HTMLInputAttributes } from "svelte/elements";
	import Error from "../Error.svelte";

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
		 * See memory-bank/ui.md § Mutate On Blur (Anti-Flicker).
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
		/** Forward a real autocomplete token (`username`, `given-name`, …); omit to leave the browser default. */
		autocomplete?: HTMLInputAttributes["autocomplete"] | undefined;
		/** Input type; defaults to text. */
		type?: HTMLInputAttributes["type"] | undefined;
		/** Field-level validation message (memory-bank/ui.md § Field Validation Errors). */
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
		autocomplete,
		type = "text",
		error,
		...restProps
	}: Props = $props();

	const uid = $props.id();
	const effectiveAriaInvalid = $derived(error ? true : ariaInvalid);
	const errorId = $derived(error ? `${id ?? name ?? uid}-error` : undefined);
	const effectiveAriaDescribedBy = $derived(
		error ? [ariaDescribedBy, errorId].filter(Boolean).join(' ') : ariaDescribedBy
	);

	// Uncontrolled draft — never sync from live `value` after mount.
	let draft = $state(untrack(() => value ?? ""));
</script>

{#if controlled}
	<input
		{...restProps}
		{type}
		{name}
		{id}
		{required}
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
		{id}
		{required}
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

<Error {error} id={errorId} role="alert" />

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
			outline: 2px solid var(--color-focus);
			outline-offset: 2px;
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
