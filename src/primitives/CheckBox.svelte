<script lang="ts">
	import {
		Checkbox,
		Label,
		type WithoutChildrenOrChild,
	} from "bits-ui";

	import CheckIcon from "@tabler/icons-svelte-runes/icons/check";

	const uid = $props.id();

	let {
		id = uid,
		checked = $bindable(false),
		indeterminate = $bindable(false),
		ref = $bindable(null),
		labelRef = $bindable(null),
		labelText = "",
		color,
		/** Stretch to the row (settings lists). Off for table cells / compact chips. */
		fullWidth = true,
		...restProps
	}: WithoutChildrenOrChild<Checkbox.RootProps> & {
		labelText?: string | undefined;
		labelRef?: HTMLLabelElement | null | undefined;
		/** Label color. Status rows pass the status text color. */
		color?: string | undefined;
		fullWidth?: boolean | undefined;
	} = $props();
</script>

<!-- Match {@link RadioGroup} item row layout; no row fill background -->
<div
	class="checkbox-row"
	class:checked
	class:full-width={fullWidth}
	style:color
>
	<Checkbox.Root {id} bind:checked bind:indeterminate bind:ref {...restProps}>
		{#snippet children({
			checked: isChecked,
			indeterminate: isIndeterminate,
		})}
			{#if isIndeterminate}
				-
			{:else if isChecked}
				<CheckIcon />
			{/if}
		{/snippet}
	</Checkbox.Root>
	{#if labelText}
		<Label.Root for={id} bind:ref={labelRef}>
			{labelText}
		</Label.Root>
	{/if}
</div>

<style>
	.checkbox-row {
		all: unset;
		box-sizing: border-box;
		height: var(--height-toggle);
		display: inline-flex;
		align-items: center;
		gap: var(--gap-button);
		/* No horizontal padding — share the same left edge as TextField etc. */
		padding: 0;
		font-size: var(--font-size-button);
		font-weight: var(--font-weight-normal);
		cursor: pointer;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		text-decoration: none;
		color: var(--color-text-secondary);
		width: auto;
		max-width: 100%;
	}

	.checkbox-row.full-width {
		width: 100%;
		height: auto;
		min-height: var(--height-toggle);
		white-space: normal;
		align-items: center;
	}

	.checkbox-row.full-width :global(label) {
		white-space: normal;
	}

	.checkbox-row:hover {
		color: var(--color-text-primary);
	}

	.checkbox-row.checked {
		color: var(--color-text-primary);
		font-weight: var(--font-weight-medium);
	}

	.checkbox-row :global(label) {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		text-decoration: none;
		color: inherit;
		font-weight: inherit;
		font-size: inherit;
		line-height: inherit;
		cursor: inherit;
	}

	:global([data-checkbox-root]) {
		all: unset;
		box-sizing: border-box;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		cursor: pointer;
		width: var(--height-checkbox);
		height: var(--height-checkbox);
		border: var(--border-default);
		border-radius: var(--border-radius);
		color: var(--color-text-primary);
		&:focus-visible {
			outline: 2px solid var(--color-focus);
			outline-offset: 2px;
		}
	}

	:global([data-checkbox-root] svg) {
		width: calc(var(--height-checkbox) * 0.75);
		height: calc(var(--height-checkbox) * 0.75);
		color: var(--color-text-primary);
	}
</style>
