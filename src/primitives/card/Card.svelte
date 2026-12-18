<script lang="ts">
	import type { Snippet } from "svelte";
	import Title from "../Title.svelte";
	import Description from "../Description.svelte";
	import type { GridSpan, UnpluginIcon } from '../../lib/types/ui.js';

	type Props = {
		children?: Snippet | undefined;
		headerActions?: Snippet | undefined;
		footerActions?: Snippet | undefined;
		title?: string | undefined;
		description?: string | undefined;
		span?: GridSpan | undefined;
		icon?: UnpluginIcon | undefined;
		maxWidth?: string | undefined;
		maxHeight?: string | undefined;
		href?: string | undefined;
		active?: boolean | undefined;
		disabled?: boolean | undefined;
		/** Paint the modal surface. Use for cards on a page background. */
		surface?: boolean | undefined;
		/** Override the content padding (CSS length). Omit for the shared default. */
		contentPadding?: string | undefined;
	};

	const {
		children,
		title,
		description,
		icon,
		headerActions,
		footerActions,
		span = 12,
		maxWidth,
		maxHeight,
		disabled = false,
		href,
		active = false,
		surface = false,
		contentPadding,
	}: Props = $props();

	const classes = $derived.by(() => [
		"card",
		"full-width",
		`child-span-${span}`,
	]);
	const style: string = $derived.by(() => {
		const styles: string[] = [];
		if (maxWidth) styles.push(`max-width: ${maxWidth}`);
		if (maxHeight) styles.push(`max-height: ${maxHeight}`);
		return styles.join("; ");
	});

	function handleLinkClick(event: MouseEvent) {
		if (disabled) {
			event.preventDefault();
			event.stopPropagation();
		}
	}
</script>

{#snippet header()}
	{#if title || description || headerActions}
		<div class="card-header">
			<div class="card-header-content">
				<div class="v-stack-xs">
					{#if title}
						<Title icon={icon ?? undefined}>{title}</Title>
					{/if}
					{#if description}
						<Description>{description}</Description>
					{/if}
				</div>
			</div>
			{@render headerActions?.()}
		</div>
	{/if}
{/snippet}

{#snippet content()}
	{#if children}
		<div
			class:card-content-with-title={title}
			class:card-content-no-title={!title}
			style:padding={contentPadding}
		>
			{@render children?.()}
		</div>
	{/if}
{/snippet}

{#snippet footer()}
	{#if footerActions}
		<div class="card-footer">
			{@render footerActions?.()}
		</div>
	{/if}
{/snippet}

{#if href}
	<a
		{href}
		class={[classes, "card-link", active && "card-link-active"]}
		data-surface={surface || undefined}
		class:disabled
		aria-disabled={disabled ? "true" : undefined}
		tabindex={disabled ? -1 : undefined}
		onclick={disabled ? handleLinkClick : undefined}
		{style}
	>
		{@render header()}
		{@render content()}
		{@render footer()}
	</a>
{:else}
	<div class={[classes]} {style} data-surface={surface || undefined} class:disabled>
		{@render header()}
		{@render content()}
		{@render footer()}
	</div>
{/if}

<style>
	.card {
		border: var(--border-default);
		border-radius: var(--border-radius);
		overflow: hidden;
		min-height: 0;
	}

	.card[data-surface] {
		background-color: var(--color-bg-modal);
	}
	.card-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--spacing-sm);
		padding: var(--spacing-md) var(--spacing-md) var(--spacing-sm);
		background-color: var(--color-bg-primary);
		border-bottom: var(--border-default);
		flex: 0;
		position: sticky;
		top: 0;
		z-index: var(--z-index-raised);
		width: 100%;
	}

	.card[data-surface] .card-header {
		background-color: var(--color-bg-modal);
	}
	.card-header-content {
		display: flex;
		gap: var(--spacing-sm);
	}

	.card-content-with-title {
		padding: var(--spacing-sm) var(--spacing-md) var(--spacing-md);
		overflow-y: auto;
	}

	.card-content-no-title {
		padding: var(--spacing-md);
	}
	.card-link:hover {
		background: var(--color-bg-hover);
		cursor: pointer;
	}

	.card-link {
		text-decoration: none;
		color: currentColor;
	}

	.card-link-active {
		background: var(--color-bg-secondary);
	}

	.card-footer {
		padding: 0 var(--spacing-md) var(--spacing-md) var(--spacing-md);
		display: flex;
		gap: var(--spacing-sm);
		justify-content: flex-start;
		align-items: center;
	}

	/* .disabled: styles/src/root.css */
</style>
