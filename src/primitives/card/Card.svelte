<script lang="ts">
	import type { Snippet } from "svelte";
	import type { GridSpan, UnpluginIcon } from '../../lib/types/ui.js';
	import TitleDescriptionHeader from "../../components/TitleDescriptionHeader.svelte";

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
			<TitleDescriptionHeader
				{title}
				{description}
				{icon}
				action={headerActions}
			/>
		</div>
	{/if}
{/snippet}

{#snippet content()}
	{#if children}
		<div
			class={{ "card-content-with-title": Boolean(title), "card-content-no-title": !title }}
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
		class={[classes, "card-link", active && "card-link-active", disabled && "disabled"]}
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
	<div class={[classes, disabled && "disabled"]} {style}>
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

	.card-header {
		padding: var(--spacing-md) var(--spacing-md) var(--spacing-sm);
		border-bottom: var(--border-default);
		flex: 0;
		position: sticky;
		top: 0;
		z-index: var(--z-index-raised);
		width: 100%;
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
