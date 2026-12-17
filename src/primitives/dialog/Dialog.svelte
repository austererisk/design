<script lang="ts">
	import type { Snippet } from "svelte";

	interface Props {
		open?: boolean;
		title: string;
		description?: string;
		disableClose?: boolean;
		class?: string;
		children: Snippet;
	}

	let {
		open = $bindable(false),
		title,
		description = "",
		disableClose = false,
		class: className,
		children
	}: Props = $props();

	const titleId = $props.id();
	let dialog = $state<HTMLDialogElement | null>(null);
	let pressedOutside = false;

	$effect(() => {
		const element = dialog;
		if (!element) return;
		if (open && !element.open) {
			element.showModal();
		} else if (!open && element.open) {
			element.close();
		}
	});

	function handleCancel(event: Event): void {
		event.preventDefault();
		if (!disableClose) open = false;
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
		if (pressedOutside && !disableClose && isOutside(event)) open = false;
		pressedOutside = false;
	}
</script>

<dialog
	bind:this={dialog}
	class={className ? `dialog ${className}` : "dialog"}
	aria-labelledby={titleId}
	oncancel={handleCancel}
	onpointerdown={handlePointerDown}
	onpointerup={handlePointerUp}
>
	<h1 id={titleId} class="dialog-title">{title}</h1>
	{#if description}
		<p class="dialog-description">{description}</p>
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
		backdrop-filter: blur(1px);
		overflow: hidden;
		overscroll-behavior: contain;
	}

	.dialog-title {
		margin: 0;
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-semibold);
		line-height: var(--line-height-heading);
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
