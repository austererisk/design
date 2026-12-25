<script lang="ts">
	import Button from "../../primitives/buttons/Button.svelte";
	import Dialog from "../../primitives/dialog/Dialog.svelte";
	import MessageBlock from "../../primitives/MessageBlock.svelte";

	interface Props {
		open?: boolean;
		title: string;
		description: string;
		confirmLabel: string;
		busyLabel?: string;
		busy?: boolean;
		error?: string | null;
		onConfirm: () => void;
		onOpenChange?: (open: boolean) => void;
	}

	let {
		open = $bindable(false),
		title,
		description,
		confirmLabel,
		busyLabel = confirmLabel,
		busy = false,
		error = null,
		onConfirm,
		onOpenChange
	}: Props = $props();

	function confirm(): void {
		if (busy) return;
		onConfirm();
	}

	function close(): void {
		open = false;
		onOpenChange?.(false);
	}
</script>

<Dialog bind:open {title} {description} disableClose={busy} onCloseRequest={close}>
	{#if error}
		<MessageBlock severity="error" role="alert" fullWidth message={error} />
	{/if}
	<div class="dialog-actions" aria-busy={busy || undefined}>
		<Button
			label="Cancel"
			type="button"
			onclick={close}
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
	.dialog-actions {
		display: flex;
		justify-content: flex-end;
		gap: var(--spacing-sm);
		margin-top: var(--spacing-xs);
	}
</style>
