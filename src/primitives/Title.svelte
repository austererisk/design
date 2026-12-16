<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import type { UnpluginIcon } from '../lib/types/ui.js';
	import Spacer from "./Spacer.svelte";

	type Props = {
		children: Snippet;
		icon?: UnpluginIcon | undefined;
		/** Between icon and name — e.g. document index. Not capitalized. */
		lead?: string | undefined;
		actions?: Snippet | undefined;
		/** bits-ui `Dialog.Title` (or other) attrs merged onto the heading. */
		titleProps?: HTMLAttributes<HTMLHeadingElement> | undefined;
	};

	const { children, icon: Icon, lead, actions, titleProps }: Props = $props();
</script>

<h1 class="title h-stack-sm" {...titleProps}>
	{#if Icon}
		<Icon />
	{/if}
	{#if lead}
		<span class="title-lead">{lead}</span>
	{/if}
	{@render children()}
	<Spacer />
	{#if actions}
		{@render actions()}
	{/if}
</h1>

<style>
	.title {
		font-size: var(--font-size-lg);
		text-transform: capitalize;
		line-height: var(--line-height-heading);
		color: var(--color-text-primary);
		flex-wrap: nowrap;
		white-space: nowrap;
		margin-block-end: 0;
	}

	.title-lead {
		font: inherit;
		color: inherit;
		text-transform: none;
	}
</style>
