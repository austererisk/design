<script lang="ts">
	import { Dialog } from "bits-ui";
	import { defaultFade, defaultScale } from '../lib/helpers/transitions.js';
	import { modals } from '../lib/store/modals.svelte.js';
	import { fade, scale } from "svelte/transition";
	import FormActions from "../primitives/form/FormActions.svelte";
	import TitleDescriptionIcon from "./TitleDescriptionIcon.svelte";
	import Button from "../primitives/buttons/Button.svelte";
	import CancelIcon from "@tabler/icons-svelte-runes/icons/x";
	import CheckIcon from "@tabler/icons-svelte-runes/icons/check";

	const INTERACT_OUTSIDE_EXCLUDE = [
		"[data-select-portal]",
		"[data-radix-select-content]",
		"[data-radix-select-viewport]",
		"[data-radix-select-item]",
		"[data-select-content]",
		"[data-combobox-portal]",
		"[data-combobox-content]",
		"[data-combobox-item]",
		"[data-popover-content]",
		"[data-dropdown-menu-content]",
		"[data-dropdown-menu-item]",
		"[data-dropdown-menu-trigger]",
		"[data-dropdown-menu-sub-content]",
	] as const;

	const modal = $derived(modals.state);
	let confirmPending = $state(false);
	/** Local open flag — `$bindable` on Dialog.Root does not reliably track store-driven `$derived`. */
	let open = $state(false);

	$effect(() => {
		open = !!modal;
	});

	/** Re-evaluate when confirmDisabled() reads reactive draft state (e.g. create title). */
	const confirmDisabled = $derived.by(() => {
		const current = modal;
		if (!current) return true;
		const disabled = current.confirmDisabled;
		return typeof disabled === "function" ? disabled() : Boolean(disabled);
	});
	const confirmBlocked = $derived(confirmDisabled || confirmPending);

	function handleOpenChange(newOpen: boolean) {
		open = newOpen;
		if (!newOpen) {
			if (confirmPending) {
				open = true;
				return;
			}
			modal?.onClose?.();
			modals.close();
		}
	}

	function shouldPreventClose(event: PointerEvent): boolean {
		if (!modal) return true;
		if (confirmPending) return true;
		if (modal.clickOutsideToClose === false) return true;

		const target = event.target as HTMLElement | null;
		if (!target) return true;
		const path =
			"composedPath" in event
				? (event as PointerEvent).composedPath()
				: [];

		if (INTERACT_OUTSIDE_EXCLUDE.some((sel) => target.closest(sel))) {
			return true;
		}
		if (
			path.some(
				(el) =>
					el instanceof HTMLElement &&
					INTERACT_OUTSIDE_EXCLUDE.some((sel) => el.closest(sel)),
			)
		)
			return true;

		return false;
	}

	function handleInteractOutside(e: PointerEvent) {
		if (shouldPreventClose(e)) e.preventDefault();
		else {
			modal?.onClose?.();
		}
	}

	function handleEscapeKeydown(e: KeyboardEvent) {
		if (confirmPending || modal?.clickOutsideToClose === false) {
			e.preventDefault();
		} else {
			modal?.onClose?.();
		}
	}

	function handleClose() {
		handleOpenChange(false);
	}

	async function runConfirm(
		handler: (() => void | Promise<void>) | undefined,
	) {
		if (!handler || confirmBlocked) return;
		const title = modal?.title;
		const closeOnConfirm = modal?.closeOnConfirm !== false;
		if (closeOnConfirm) {
			modals.close();
			await new Promise<void>((resolve) => {
				requestAnimationFrame(() => resolve());
			});
		} else {
			confirmPending = true;
		}
		try {
			const result: unknown = handler();
			if (result instanceof Promise) {
				await result;
			}
		} catch (error) {
			console.error("[modal] confirm failed:", title, error);
		} finally {
			confirmPending = false;
		}
	}
</script>

<Dialog.Root bind:open onOpenChange={handleOpenChange}>
	<Dialog.Portal disabled>
		<Dialog.Overlay forceMount>
			{#snippet child({ props, open })}
				{#if open}
					<div {...props} class="app-modal-overlay" transition:fade={defaultFade}></div>
				{/if}
			{/snippet}
		</Dialog.Overlay>
		<Dialog.Content
			forceMount
			onInteractOutside={handleInteractOutside}
			onEscapeKeydown={handleEscapeKeydown}
		>
			{#snippet child({ props, open })}
				{#if open}
					<div {...props} class="app-modal-content">
						<div class="modal-stack" transition:scale={defaultScale}>
							{#if modal}
								<Dialog.Title level={1}>
									{#snippet child({ props: titleProps })}
										{#if modal.description}
											<Dialog.Description>
												{#snippet child({
													props: descriptionProps,
												})}
													<TitleDescriptionIcon
														title={modal.title}
														description={
															modal.description
														}
														icon={modal.icon}
														helpDocId={
															modal.helpDocId
														}
														helpHash={
															modal.helpHash
														}
														{titleProps}
														{descriptionProps}
													/>
												{/snippet}
											</Dialog.Description>
										{:else}
											<TitleDescriptionIcon
												title={modal.title}
												icon={modal.icon}
												helpDocId={modal.helpDocId}
												helpHash={modal.helpHash}
												{titleProps}
											/>
										{/if}
									{/snippet}
								</Dialog.Title>

								{#if modal.message}
									<div data-modal-body>
										{modal.message}
									</div>
								{/if}

								{#if modal.Body}
									{@const Body = modal.Body}
									<div data-modal-body>
										<Body {...modal.bodyProps ?? {}} />
									</div>
								{/if}

								{#if !modal.hideActions}
									{@const CancelIconRender =
										modal.cancelIcon || CancelIcon}
									{@const ConfirmIconRender =
										modal.confirmIcon || CheckIcon}
									<FormActions>
										{#if !modal.hideCancel}
											<Button
												variant="transparent"
												onclick={handleClose}
												disabled={confirmPending}
												severity={modal.cancelSeverity ||
													"default"}
												label={modal.cancelLabel ||
													"Cancel"}
												icon={CancelIconRender}
											/>
										{/if}

										{#if modal.onConfirm}
											{@const confirmButton = {
												disabled: confirmBlocked,
												severity:
													modal.confirmSeverity ||
													"default",
												label:
													modal.confirmLabel ||
													"Confirm",
												icon: confirmPending
													? undefined
													: ConfirmIconRender,
												loading: confirmPending,
											}}
											{#if modal.onSecondaryConfirm}
												<div
													class="button-group"
													role="group"
												>
													<Button
														{...confirmButton}
														onclick={async (
															e: MouseEvent,
														) => {
															e.preventDefault();
															e.stopPropagation();
															await runConfirm(
																modal.onConfirm,
															);
														}}
													/>
													<Button
														disabled={
															confirmBlocked
														}
														onclick={async (
															e: MouseEvent,
														) => {
															e.preventDefault();
															e.stopPropagation();
															await runConfirm(
																modal.onSecondaryConfirm,
															);
														}}
														severity={modal.confirmSeverity ||
															"default"}
														label={modal.secondaryConfirmLabel ||
															"Confirm"}
														icon={confirmPending
															? undefined
															: modal.secondaryConfirmIcon}
														loading={confirmPending}
													/>
												</div>
											{:else}
												<Button
													{...confirmButton}
													onclick={async (
														e: MouseEvent,
													) => {
														e.preventDefault();
														e.stopPropagation();
														await runConfirm(
															modal.onConfirm,
														);
													}}
												/>
											{/if}
										{/if}
									</FormActions>
								{/if}
							{/if}
						</div>
					</div>
				{/if}
			{/snippet}
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>

<style>
	.modal-stack {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-modal-section-gap);
	}

	:global([data-dialog-overlay].app-modal-overlay) {
		position: fixed;
		inset: 0;
		background-color: rgba(0, 0, 0, 0.4);
		backdrop-filter: blur(1px);
		z-index: var(--z-index-modal-overlay);
	}

	:global([data-dialog-content].app-modal-content) {
		position: fixed;
		left: 50%;
		top: 10vh;
		transform: translateX(-50%);
		z-index: calc(var(--z-index-modal-overlay) + 1);
	}

	:global([data-dialog-content].app-modal-content > div) {
		background-color: var(--color-bg-modal);
		border-radius: var(--border-radius);
		border: var(--border-default);
		box-shadow: var(--shadow-popover);
		padding: var(--spacing-modal-padding);
		/* dvh: track the visual viewport when mobile browser chrome collapses. */
		max-height: 80dvh;
		width: fit-content;
		max-width: 1000px;
		min-width: 400px;
		box-sizing: border-box;
		overflow: hidden;

		@media (max-width: 768px) {
			width: 90vw;
			/* 400px min-width would overflow narrow phones. */
			min-width: 0;
		}
	}

	:global([data-dialog-content].app-modal-content .title.h-stack-sm) {
		gap: var(--spacing-modal-title-icon-gap);
	}

	:global([data-dialog-content].app-modal-content .title svg) {
		width: var(--icon-size-default);
		height: var(--icon-size-default);
		flex-shrink: 0;
	}

	:global([data-modal-body]) {
		overflow-y: auto;
		overflow-x: hidden;
		flex: 1;
		min-height: 0;
		min-width: 0;
		max-width: 100%;
	}

	.button-group {
		display: inline-flex;
		flex-wrap: nowrap;
		align-items: stretch;
	}

	.button-group :global(> :first-child) {
		border-top-right-radius: 0;
		border-bottom-right-radius: 0;
	}

	.button-group :global(> :last-child) {
		border-top-left-radius: 0;
		border-bottom-left-radius: 0;
		margin-inline-start: calc(-1 * var(--border-width));
	}
</style>
