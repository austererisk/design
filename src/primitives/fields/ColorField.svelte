<script lang="ts">
	import type { HTMLInputAttributes } from "svelte/elements";
	import type { FieldViewType } from "../../lib/types/ui.js";
	import Error from "../Error.svelte";

	type Props = {
		name: string;
		value?: string | undefined;
		placeholder?: string | undefined;
		disabled?: boolean | undefined;
		readonly?: boolean | undefined;
		onchange?: ((value: string) => void) | undefined;
		onblur?: ((e: Event) => void) | undefined;
		onfocus?: ((e: Event) => void) | undefined;
		view?: FieldViewType | undefined;
		id?: string | undefined;
		required?: boolean | undefined;
		"aria-label"?: string | undefined;
		"aria-invalid"?: HTMLInputAttributes["aria-invalid"] | undefined;
		"aria-describedby"?: string | undefined;
		error?: string | undefined;
		[key: string]: unknown;
	};

	const {
		view = "form",
		value = "",
		placeholder = "#000000",
		onchange,
		onblur,
		onfocus,
		name,
		disabled,
		readonly,
		id,
		required,
		"aria-label": ariaLabel,
		"aria-invalid": ariaInvalid,
		"aria-describedby": ariaDescribedBy,
		error,
		...restProps
	}: Props = $props();

	const uid = $props.id();
	const errorId = $derived(error ? `${id ?? name ?? uid}-error` : undefined);
	const effectiveAriaInvalid = $derived(error ? true : ariaInvalid);
	const effectiveAriaDescribedBy = $derived(
		error ? [ariaDescribedBy, errorId].filter(Boolean).join(" ") : ariaDescribedBy
	);

	const shortHex = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i;
	const fullHex = /^#[0-9a-f]{6}$/i;

	function normalizeHex(raw: string | undefined): string | undefined {
		const trimmed = raw?.trim() ?? "";
		const short = shortHex.exec(trimmed);
		if (short) {
			return `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}`.toLowerCase();
		}
		return fullHex.test(trimmed) ? trimmed.toLowerCase() : undefined;
	}

	const fallbackColor = $derived(normalizeHex(placeholder) ?? "#000000");
	const selectedColor = $derived(normalizeHex(value));
	const currentColor = $derived(selectedColor ?? fallbackColor);

	function handleChange(event: Event): void {
		const next = normalizeHex((event.currentTarget as HTMLInputElement).value);
		if (next) onchange?.(next);
	}
</script>

<div class="color-field-group">
	<div
		class="color-field"
		class:empty={!selectedColor}
		data-field
		data-view={view}
		data-invalid={error ? "true" : undefined}
	>
		<span
			class="color-field-swatch"
			style:background-color={currentColor}
			aria-hidden="true"
		></span>
		<span class="color-field-value">{currentColor}</span>
		<input
			{...restProps}
			type="color"
			{name}
			{id}
			{required}
			{disabled}
			{readonly}
			value={currentColor}
			aria-label={ariaLabel}
			aria-invalid={effectiveAriaInvalid}
			aria-describedby={effectiveAriaDescribedBy}
			onchange={handleChange}
			onblur={(e) => onblur?.(e)}
			onfocus={(e) => onfocus?.(e)}
		/>
	</div>
	<Error {error} id={errorId} role="alert" />
</div>

<style>
	.color-field-group {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
		width: 100%;
	}

	.color-field {
		position: relative;
		display: flex;
		align-items: center;
		gap: var(--spacing-sm);
		box-sizing: border-box;
		font-family: var(--font-family);
		font-size: var(--font-size-md);
		cursor: pointer;
	}

	.color-field-swatch {
		width: 20px;
		height: 20px;
		border: var(--border-default);
		border-radius: 50%;
		flex-shrink: 0;
	}

	.color-field-value {
		color: var(--color-text-primary);
		font-variant-numeric: tabular-nums;
	}

	.color-field.empty .color-field-value {
		color: var(--color-text-secondary);
	}

	.color-field input[type="color"] {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		padding: 0;
		border: 0;
		opacity: 0;
		cursor: pointer;
	}

	.color-field input[type="color"]:disabled {
		cursor: not-allowed;
	}

	.color-field:has(input:disabled) {
		opacity: var(--opacity-disabled);
	}

	.color-field:focus-within {
		outline: 2px solid var(--color-focus);
		outline-offset: 2px;
	}

	.color-field[data-view="form"] {
		width: 100%;
	}

	.color-field[data-view="cell"] {
		display: flex;
		width: 100%;
		height: 100%;
		min-height: var(--height-row);
	}

	.color-field[data-view="card"] {
		height: var(--height-field-card);
	}
</style>
