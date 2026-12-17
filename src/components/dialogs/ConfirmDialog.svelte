<script lang="ts">
	import Button from "../../primitives/buttons/Button.svelte";
	import Dialog from "../../primitives/dialog/Dialog.svelte";

	interface Props {
		open?: boolean;
		title: string;
		description: string;
		confirmLabel: string;
		busyLabel?: string;
		busy?: boolean;
		error?: string | null;
		onConfirm: () => void;
	}

	let {
		open = $bindable(false),
		title,
		description,
		confirmLabel,
		busyLabel = confirmLabel,
		busy = false,
		error = null,
		onConfirm
	}: Props = $props();

	function confirm(): void {
		if (busy) return;
		onConfirm();
	}
</script>

<Dialog bind:open {title} {description} disableClose={busy}>
	{#if error}
		<p class="dialog-error" role="alert">{error}</p>
	{/if}
	<div class="dialog-actions" aria-busy={busy || undefined}>
		<Button
			label="Cancel"
			type="button"
			onclick={() => (open = false)}
			disabled={busy}
		/>
		<Button
			label={busy ? busyLabel : confirmLabel}
			variant="default"
			severity="error"
			onclick={confirm}
			disabled={busy}
		/>
	</div>
</Dialog>

<style>
	.dialog-error {
		margin: 0;
		min-height: 1lh;
		color: var(--color-text-error);
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
	}

	.dialog-actions {
		display: flex;
		justify-content: flex-end;
		gap: var(--spacing-sm);
		margin-top: var(--spacing-xs);
	}
</style>
