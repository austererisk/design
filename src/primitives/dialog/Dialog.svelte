<script lang="ts">
	import type { Snippet } from "svelte";
	import type { UnpluginIcon } from "../../lib/types/ui.js";
	import { setDialogPortalTarget } from "../../lib/helpers/dialogPortalTarget.js";

	interface Props {
		id?: string;
		open?: boolean;
		title: string;
		titleIcon?: UnpluginIcon | undefined;
		description?: string;
		disableClose?: boolean;
		onCloseRequest?: () => void;
		class?: string;
		headerActions?: Snippet;
		children: Snippet;
	}

	let {
		id,
		open = $bindable(false),
		title,
		titleIcon: TitleIcon,
		description = "",
		disableClose = false,
		onCloseRequest,
		class: className,
		headerActions,
		children
	}: Props = $props();

	const uid = $props.id();
	const titleId = `${uid}-title`;
	const descriptionId = `${uid}-description`;
	let dialog = $state<HTMLDialogElement | null>(null);
	let pressedOutside = false;
	setDialogPortalTarget(() => dialog);

	function focusInitial(element: HTMLDialogElement): void {
		const preferred = element.querySelector<HTMLElement>("[autofocus]");
		const bodyControl = [
			...element.querySelectorAll<HTMLElement>(
				'.dialog-body :is(input, select, textarea, button, a[href], [tabindex]:not([tabindex="-1"]), [contenteditable="true"])'
			),
		].find(
			(control) =>
				!control.hasAttribute("disabled") &&
				!(control instanceof HTMLInputElement && control.type === "hidden")
		);
		const fallback = element.querySelector<HTMLElement>(
			'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
		);
		(preferred ?? bodyControl ?? fallback)?.focus();
	}

	$effect(() => {
		const element = dialog;
		if (!element) return;
		if (open && !element.open) {
			element.showModal();
			focusInitial(element);
		} else if (!open && element.open) {
			element.close();
		}
	});

	function requestDismiss(): void {
		if (disableClose) return;
		if (onCloseRequest) onCloseRequest();
		else open = false;
	}

	function handleCancel(event: Event): void {
		event.preventDefault();
		requestDismiss();
	}

	function isOutside(event: PointerEvent): boolean {
		const element = dialog;
		if (!element) return false;
		const rect = element.getBoundingClientRect();
		return (
			event.clientX < rect.left ||
			event.clientX > rect.right ||
			event.clientY < rect.top ||
			event.clientY > rect.bottom
		);
	}

	function handlePointerDown(event: PointerEvent): void {
		pressedOutside = !disableClose && isOutside(event);
	}

	function handlePointerUp(event: PointerEvent): void {
		if (pressedOutside && !disableClose && isOutside(event)) requestDismiss();
		pressedOutside = false;
	}
</script>

<dialog
	{id}
	bind:this={dialog}
	class={className ? `dialog ${className}` : "dialog"}
	aria-labelledby={titleId}
	aria-describedby={description ? descriptionId : undefined}
	oncancel={handleCancel}
	onpointerdown={handlePointerDown}
	onpointerup={handlePointerUp}
>
	<div class="dialog-header">
		<h1 id={titleId} class="dialog-title">
			{#if TitleIcon}
				<span class="dialog-title-icon"><TitleIcon aria-hidden="true" /></span>
			{/if}
			<span>{title}</span>
		</h1>
		{#if headerActions}
			<div class="dialog-header-actions">
				{@render headerActions()}
			</div>
		{/if}
	</div>
	{#if description}
		<p id={descriptionId} class="dialog-description">{description}</p>
	{/if}
	<div class="dialog-body">
		{@render children()}
	</div>
</dialog>

<style>
	.dialog {
		box-sizing: border-box;
		width: min(32rem, calc(100vw - 2 * var(--spacing-md)));
		max-width: 1000px;
		max-height: 80dvh;
		margin: 10vh auto auto;
		padding: var(--spacing-lg);
		overflow: auto;
		border: var(--border-default);
		border-radius: var(--border-radius);
		background: var(--color-bg-modal);
		color: var(--color-text-primary);
		box-shadow: var(--shadow-popover);
	}

	.dialog:modal {
		overscroll-behavior: contain;
	}

	.dialog::backdrop {
		background: var(--color-overlay);
		-webkit-backdrop-filter: blur(1px);
		backdrop-filter: blur(1px);
		overflow: hidden;
		overscroll-behavior: contain;
	}

	.dialog-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--spacing-sm);
	}

	.dialog-title {
		display: flex;
		flex: 1 1 auto;
		align-items: center;
		gap: var(--spacing-sm);
		min-width: 0;
		margin: 0;
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-heading);
		overflow-wrap: anywhere;
	}

	.dialog-title-icon {
		display: inline-flex;
		flex: 0 0 auto;
	}

	.dialog-header-actions {
		flex: 0 0 auto;
		display: flex;
		align-items: center;
		gap: var(--spacing-xs);
	}

	.dialog-description {
		margin: var(--spacing-sm) 0 0;
		color: var(--color-text-secondary);
		font-size: var(--font-size-md);
		line-height: var(--line-height-prose);
	}

	.dialog-body {
		margin-top: var(--spacing-lg);
	}
</style>
