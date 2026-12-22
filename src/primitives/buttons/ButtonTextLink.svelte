<script lang="ts">
	// Icons
	import ExternalIcon from "@tabler/icons-svelte-runes/icons/external-link";
	import type { Snippet } from "svelte";
	import { isAppHref } from '../../lib/helpers/isAppHref.js';

	type Props = {
		href?: string | undefined;
		disabled?: boolean | undefined;
		ariaCurrent?: "page" | "step" | "location" | "date" | "time" | boolean | undefined;
		onclick?: ((event: MouseEvent) => void) | undefined;
		children: Snippet;
		download?: string | undefined;
	};

	const {
		href,
		disabled = false,
		ariaCurrent,
		onclick,
		children,
		download = undefined,
	}: Props = $props();

	const isExternalHttp = $derived(Boolean(href && /^https?:/i.test(href)));

	function handleClick(e: MouseEvent) {
		if (disabled) {
			e.preventDefault();
			return;
		}
		onclick?.(e);
	}
</script>

{#if href && !disabled}
	{#if isAppHref(href)}
		<a
			{href}
			{download}
			aria-current={ariaCurrent}
			class="common"
			onclick={onclick ? handleClick : undefined}
		>
			{@render children?.()}
		</a>
	{:else}
		<a
			{href}
			{download}
			target={isExternalHttp ? "_blank" : undefined}
			rel={isExternalHttp ? "noopener noreferrer" : undefined}
			aria-current={ariaCurrent}
			class="common"
			onclick={onclick ? handleClick : undefined}
		>
			{#if isExternalHttp}
				<ExternalIcon aria-hidden="true" />
			{/if}
			{@render children?.()}
		</a>
	{/if}
{:else}
	<button
		type="button"
		{disabled}
		aria-current={ariaCurrent}
		class="common"
		onclick={onclick ? handleClick : undefined}
	>
		{#if isExternalHttp}
			<ExternalIcon aria-hidden="true" />
		{/if}
		{@render children?.()}
	</button>
{/if}

<style>
	.common {
		all: unset;
		box-sizing: border-box;
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		color: var(--color-text-secondary);
		display: inline-flex;
		align-items: center;
		gap: var(--spacing-xs);
		text-decoration: underline;
		cursor: pointer;
		&:hover {
			color: var(--color-text-primary);
		}
		&:focus-visible {
			border-color: var(--color-focus);
		}
	}
</style>
