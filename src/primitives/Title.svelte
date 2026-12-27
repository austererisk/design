<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import type { UnpluginIcon } from '../lib/types/ui.js';
	import Spacer from "./Spacer.svelte";

	type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

	type Props = {
		children?: Snippet | undefined;
		/** Semantic heading level. Defaults to 2; do not skip levels. */
		level?: HeadingLevel | undefined;
		icon?: UnpluginIcon | undefined;
		/** Between icon and name — e.g. document index. Not capitalized. */
		lead?: string | undefined;
		actions?: Snippet | undefined;
		/** bits-ui `Dialog.Title` (or other) attrs merged onto the heading. */
		titleProps?: HTMLAttributes<HTMLHeadingElement> | undefined;
		/** Allow heading and actions to wrap on narrow layouts. */
		wrap?: boolean | undefined;
	};

	const {
		children,
		level = 2,
		icon: Icon,
		lead,
		actions,
		titleProps,
		wrap = false,
	}: Props = $props();

	const tag = $derived(`h${level}` as const);
	const hasHeading = $derived(Boolean(children || lead?.trim()));
</script>

{#if hasHeading}
	<svelte:element this={tag} class={["title", "h-stack-sm", wrap && "title-wrap"]} {...titleProps}>
		{#if Icon}
			<Icon />
		{/if}
		{#if lead}
			<span class="title-lead">{lead}</span>
		{/if}
		{@render children?.()}
		<Spacer />
		{#if actions}
			{@render actions()}
		{/if}
	</svelte:element>
{/if}

<style>
	.title {
		color: var(--color-text-primary);
		flex-wrap: nowrap;
		white-space: nowrap;
		margin-block-end: 0;
	}

	.title-wrap {
		flex-wrap: wrap;
		min-width: 0;
		white-space: normal;
		overflow-wrap: anywhere;
	}

	.title-lead {
		font: inherit;
		color: inherit;
	}
</style>
