<script lang="ts">
	import type { HTMLInputAttributes } from "svelte/elements";
	import type { FieldViewType } from "../../lib/types/ui.js";
	import Error from "../Error.svelte";
	import ColorSwatch from "../../components/ColorSwatch.svelte";
	import { getFieldContext, joinIds } from "../../lib/helpers/fieldContext.js";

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
	const field = getFieldContext();
	const resolvedId = $derived(id ?? field?.controlId());
	const fieldError = $derived(field?.error() ?? error);
	const ownsError = $derived(field?.error() === undefined);
	const effectiveRequired = $derived(required ?? field?.required());
	const errorId = $derived(
		fieldError
			? (field?.errorId() ?? `${resolvedId ?? name ?? uid}-error`)
			: undefined
	);
	const describedById = $derived(field?.descriptionId());
	const effectiveAriaInvalid = $derived(fieldError ? true : ariaInvalid);
	const effectiveAriaDescribedBy = $derived(
		fieldError
			? joinIds(ariaDescribedBy, describedById, errorId)
			: joinIds(ariaDescribedBy, describedById)
	);
	let colorInput = $state<HTMLInputElement | null>(null);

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

	$effect(() => {
		colorInput?.setCustomValidity(
			effectiveRequired && !selectedColor ? "Choose a colour." : ""
		);
	});

	function handleChange(event: Event): void {
		if (disabled || readonly) return;
		const next = normalizeHex((event.currentTarget as HTMLInputElement).value);
		if (next) onchange?.(next);
	}
</script>

<div class="color-field-group">
	<div
		class={["color-field", !selectedColor && "empty"]}
		data-field
		data-view={view}
		data-invalid={error ? "true" : undefined}
	>
		<ColorSwatch color={currentColor} size={20} aria-hidden="true" />
		<span class="color-field-value">{currentColor}</span>
		<input type="hidden" {name} value={selectedColor ?? ""} disabled={disabled} autocomplete="off" />
		<input
			{...restProps}
			bind:this={colorInput}
			type="color"
			id={resolvedId}
			required={effectiveRequired}
			disabled={disabled || readonly}
			aria-readonly={readonly || undefined}
			value={currentColor}
			aria-label={ariaLabel}
			aria-invalid={effectiveAriaInvalid}
			aria-describedby={effectiveAriaDescribedBy}
			onchange={handleChange}
			onblur={(e) => onblur?.(e)}
			onfocus={(e) => onfocus?.(e)}
		/>
	</div>
	{#if ownsError}
		<Error error={fieldError} id={errorId} role="alert" />
	{/if}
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
		border-color: var(--color-focus);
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
