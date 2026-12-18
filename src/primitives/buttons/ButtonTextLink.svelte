<script lang="ts">
	// Icons
	import ExternalIcon from "@tabler/icons-svelte-runes/icons/external-link";
	import type { Snippet } from "svelte";
	import { isAppHref } from '../../lib/helpers/isAppHref.js';

	type Props = {
		href?: string | undefined;
		disabled?: boolean | undefined;
		ariaCurrent?: "page" | "step" | "location" | "date" | "time" | boolean | undefined;
		onclick?: (() => void) | undefined;
		children: Snippet;
		download?: string | undefined;
	};

	const {
		href,
		disabled,
		ariaCurrent,
		onclick,
		children,
		download = undefined,
	}: Props = $props();

	function handleClick(e: MouseEvent) {
		if (disabled) {
			e.preventDefault();
			return;
		}

		if (href) {
			e.preventDefault();
			window.open(href, "_blank");
		} else {
			onclick?.();
		}
	}
</script>

{#if isAppHref(href) && !disabled}
	<a {href} {download} aria-current={ariaCurrent} class={["common"]}>
		{@render children?.()}
	</a>
{:else}
	<button onclick={handleClick} {disabled} aria-current={ariaCurrent} class={["common"]}>
		{#if href?.startsWith("http")}
			<ExternalIcon />
		{/if}
		{@render children?.()}
	</button>
{/if}

<style>
	.common {
		all: unset;
		box-sizing: border-box;
		color: var(--color-text-secondary);
		display: inline-flex;
		align-items: center;
		gap: 2px;
		text-decoration: underline;
		cursor: pointer;
		&:hover {
			color: var(--color-text-primary);
		}
	}
</style>
