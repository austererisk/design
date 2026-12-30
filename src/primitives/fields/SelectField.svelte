<script lang="ts" generics="Type extends 'single' | 'multiple' = 'single'">
	import { Select, type WithoutChildrenOrChild } from "bits-ui";
	import type { HTMLInputAttributes } from "svelte/elements";
	import type { FieldViewType } from '../../lib/types/ui.js';
	import DownIcon from "@tabler/icons-svelte-runes/icons/chevron-down";
	import CheckIcon from "@tabler/icons-svelte-runes/icons/check";
	import Error from "../Error.svelte";
	import { getDialogPortalTarget } from "../../lib/helpers/dialogPortalTarget.js";
	import { getFieldContext, joinIds } from "../../lib/helpers/fieldContext.js";

	type SelectItem = {
		value: string;
		label: string;
		/** When set, shown on the closed trigger instead of `label` (dropdown still uses `label`). */
		triggerLabel?: string | undefined;
		disabled?: boolean | undefined;
		color?: string | undefined;
	};

	type Value = Type extends "multiple" ? string[] : string;

	type Props = {
		type?: Type | undefined;
		value?: Value | undefined;
		onValueChange?: ((newValue: Value) => void) | undefined;
		placeholder?: string | undefined;
		items: SelectItem[];
		contentProps?: WithoutChildrenOrChild<Select.ContentProps> | undefined;
		disabled?: boolean | undefined;
		open?: boolean | undefined;
		onOpenChange?: ((open: boolean) => void) | undefined;
		onblur?: ((event: Event) => void) | undefined;
		view?: FieldViewType | undefined;
		/** When false, trigger sizes to content instead of stretching full row width. */
		fullWidth?: boolean | undefined;
		/** Forwarded to bits-ui Select.Root for form submission. */
		name?: string | undefined;
		/** Autocomplete token forwarded to the hidden input; defaults to `off`. Pass an explicit token only when needed. */
		autocomplete?: HTMLInputAttributes["autocomplete"] | undefined;
		/** Field-level validation message. */
		error?: string | undefined;
		/** Id for the trigger, when a sibling `<label for>` names it. */
		id?: string | undefined;
		"aria-label"?: string | undefined;
		"aria-describedby"?: string | undefined;
	};

	let {
		type = "single" as Type,
		value = $bindable((type === "multiple" ? [] : "") as Value),
		items,
		contentProps,
		placeholder,
		onValueChange,
		onblur,
		disabled,
		open = $bindable(false),
		onOpenChange,
		view = "form",
		fullWidth = true,
		name,
		autocomplete = "off",
		error,
		id,
		"aria-label": ariaLabel,
		"aria-describedby": ariaDescribedBy,
	}: Props = $props();

	const uid = $props.id();
	const field = getFieldContext();
	const resolvedId = $derived(id ?? field?.controlId());
	const fieldError = $derived(field?.error() ?? error);
	const ownsError = $derived(field?.error() === undefined);
	const effectiveRequired = $derived(field?.required());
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
	const dialogPortalTarget = getDialogPortalTarget();
	const portalTarget = $derived(dialogPortalTarget?.() ?? undefined);

	const selectedItem = $derived(
		type === "single" && typeof value === "string"
			? items?.find((item) => item.value === value)
			: undefined,
	);

	const triggerText = $derived.by(() => {
		if (type === "multiple") {
			const selected = Array.isArray(value) ? value : [];
			if (selected.length === 0) return undefined;
			const labels = selected
				.map((v) => {
					const item = items?.find((i) => i.value === v);
					return item ? (item.triggerLabel ?? item.label) : undefined;
				})
				.filter((label): label is string => Boolean(label));
			return labels.length > 0 ? labels.join(", ") : undefined;
		}
		return selectedItem
			? (selectedItem.triggerLabel ?? selectedItem.label)
			: undefined;
	});

	function toSingleString(newValue: string | string[] | undefined): string {
		if (Array.isArray(newValue)) {
			return newValue[0] ?? "";
		}
		return newValue || "";
	}

	function handleValueChange(newValue: string | string[] | undefined) {
		if (type === "multiple") {
			const next = (Array.isArray(newValue) ? newValue : []) as Value;
			value = next;
			onValueChange?.(next);
			return;
		}
		const stringValue = toSingleString(newValue) as Value;
		value = stringValue;
		onValueChange?.(stringValue);
	}

	function handleOpenChange(newOpen: boolean) {
		// Call parent's onOpenChange if provided
		onOpenChange?.(newOpen);

		// Trigger onblur when select closes (to match behavior of other fields)
		if (!newOpen && onblur) {
			const stringValue = Array.isArray(value)
				? value.join(",")
				: value || "";
			// Create a synthetic blur event with the current value
			const syntheticEvent = new Event("blur", { bubbles: true });
			const syntheticTarget = {
				value: stringValue,
			} as HTMLSelectElement;
			Object.defineProperty(syntheticEvent, "target", {
				value: syntheticTarget,
				writable: false,
			});
			onblur(syntheticEvent);
		}
	}

	function readSpacingXsPx(): number {
		if (typeof document === "undefined") return 4;
		const raw = getComputedStyle(document.documentElement)
			.getPropertyValue("--spacing-xs")
			.trim();
		const parsed = Number.parseFloat(raw);
		return Number.isFinite(parsed) ? parsed : 4;
	}

	const mergedContentProps = $derived({
		collisionPadding: readSpacingXsPx(),
		...contentProps,
	} as WithoutChildrenOrChild<Select.ContentProps>);
</script>

<svelte:boundary>
	<Select.Root
		{type}
		{...(name !== undefined ? { name } : {})}
		{autocomplete}
		required={effectiveRequired}
		bind:value={value as never}
		{...(type === "multiple" ? { allowDeselect: true } : {})}
		onValueChange={handleValueChange}
		disabled={disabled ?? false}
		bind:open
		onOpenChange={handleOpenChange}
	>
		<Select.Trigger
			id={resolvedId}
			class="select-trigger"
			data-field
			data-view={view}
			data-full-width={fullWidth ? "true" : "false"}
			aria-label={ariaLabel}
			aria-invalid={fieldError ? true : undefined}
			aria-describedby={effectiveAriaDescribedBy}
		>
			<span
				class="select-trigger-text"
				style={selectedItem?.color
					? `color: ${selectedItem.color};`
					: undefined}
			>
				{triggerText ?? placeholder}
			</span>
			<DownIcon class="select-trigger-icon" />
		</Select.Trigger>
		<Select.Portal to={portalTarget}>
			<Select.Content {...mergedContentProps} data-select-portal="true">
				<Select.Viewport class="select-viewport">
					{#each items as { value, label, disabled = false, color } (value)}
						<Select.Item
							{value}
							{label}
							{disabled}
							style={color ? `color: ${color};` : undefined}
						>
							{#snippet children({ selected })}
								<span class="select-item-label">{label}</span>
								{#if selected}
									<CheckIcon />
								{/if}
							{/snippet}
						</Select.Item>
					{/each}
				</Select.Viewport>
			</Select.Content>
		</Select.Portal>
	</Select.Root>
</svelte:boundary>

{#if ownsError}
	<Error error={fieldError} id={errorId} role="alert" />
{/if}

<style>
	:global([data-select-trigger]) {
		all: unset;
		box-sizing: border-box;
		font-family: var(--font-family);
		font-size: var(--font-size-md);
		font-weight: var(--font-weight-normal);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--spacing-sm);
		color: var(--color-text-primary);
		width: 100%;
		min-width: 12em;
		&:focus-visible {
			border-color: var(--color-focus);
		}
		/* form / cell / focus chrome: styles/src/field.css */
		&[data-view="form"] {
			width: 100%;
			min-width: 0;
		}
		&[data-view="cell"] {
			height: var(--height-row);
			field-sizing: content;
		}
		&[data-view="card"] {
			height: var(--height-field-card);
		}
	}

	:global([data-select-trigger][data-full-width="false"]),
	:global([data-select-trigger][data-full-width="false"][data-view="form"]) {
		width: fit-content;
		max-width: min(20em, 100%);
		min-width: 12em;
	}

	.select-trigger-text {
		flex: 1 1 auto;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	:global([data-select-trigger] svg.select-trigger-icon) {
		flex-shrink: 0;
		margin-inline-start: auto;
	}
	/*
	 * Bits sets inline `min-width: max-content` on the floating wrapper.
	 * Anchor width vars live on the wrapper as `--bits-floating-anchor-*`
	 * (`--bits-select-anchor-width` is only aliased on the content node).
	 * At least as wide as the trigger; grow for option labels (compact TZ /
	 * `fullWidth={false}` triggers are much narrower than IANA names).
	 */
	:global(
			[data-bits-floating-content-wrapper]:has(
					[data-select-portal="true"]
				)
		) {
		width: max(
			var(--bits-floating-anchor-width),
			max-content
		) !important;
		min-width: var(--bits-floating-anchor-width) !important;
		max-width: var(
			--bits-floating-available-width,
			calc(100vw - 2 * var(--spacing-xs))
		) !important;
	}

	/* Shared list chrome: styles/src/bits-listbox.css */
	:global([data-select-content]) {
		width: 100%;
		min-width: max-content;
		max-width: 100%;
		box-sizing: border-box;
	}

	/* Component sizing overrides the shared list item base. */
	:global([data-select-item]) {
		min-width: max-content;
		max-width: 100%;
		height: var(--height-button);
		padding: var(--padding-button);
	}

	/*
	 * Bits UI hides viewport scrollbars with equal !important rules; the local
	 * class raises specificity so thin scrollbars win when the list overflows.
	 */
	:global([data-select-viewport].select-viewport) {
		min-width: 100%;
		min-height: 0;
		scrollbar-width: thin !important;
		scrollbar-color: var(--color-border) transparent !important;
		-ms-overflow-style: auto !important;
	}

	:global([data-select-viewport].select-viewport::-webkit-scrollbar) {
		display: block !important;
		width: 0.5em;
	}

	:global([data-select-viewport].select-viewport::-webkit-scrollbar-thumb) {
		background-color: var(--color-border);
		border-radius: var(--border-radius);
	}

	.select-item-label {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
