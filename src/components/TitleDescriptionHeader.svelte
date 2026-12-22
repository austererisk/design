<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import type { UnpluginIcon } from "../lib/types/ui.js";
	import Title from "../primitives/Title.svelte";
	import Description from "../primitives/Description.svelte";
	import HelpLink from "../primitives/HelpLink.svelte";

	type Props = {
		title?: string | undefined;
		description?: string | undefined;
		icon?: UnpluginIcon | undefined;
		/** Compact help (?) beside the title. */
		helpDocId?: string | undefined;
		helpHash?: string | undefined;
		action?: Snippet | undefined;
		titleProps?: HTMLAttributes<HTMLHeadingElement> | undefined;
		descriptionProps?: HTMLAttributes<HTMLSpanElement> | undefined;
		class?: string | undefined;
	};

	const {
		title,
		description,
		icon,
		helpDocId,
		helpHash,
		action,
		titleProps,
		descriptionProps,
		class: className,
	}: Props = $props();
</script>

<div class={["title-description-header", className]}>
	{#if title || description || helpDocId}
		<div class="title-description-copy v-stack-xs">
			{#if title || helpDocId}
				<div class="h-stack-xs">
					{#if title}
						<Title {icon} {titleProps}>
							{title}
						</Title>
					{/if}
					{#if helpDocId}
						<HelpLink
							docId={helpDocId}
							hash={helpHash}
							size="compact"
							variant="icon"
						/>
					{/if}
				</div>
			{/if}
			{#if description}
				<Description {descriptionProps}>
					{description}
				</Description>
			{/if}
		</div>
	{/if}
	{#if action}
		<div class="title-description-action">
			{@render action()}
		</div>
	{/if}
</div>

<style>
	.title-description-header {
		display: flex;
		width: 100%;
		justify-content: space-between;
		align-items: flex-start;
		gap: var(--spacing-md);
	}

	.title-description-copy {
		min-width: 0;
	}

	.title-description-action {
		flex-shrink: 0;
	}

	@media screen and (max-width: 768px) {
		.title-description-header {
			flex-direction: column;
			align-items: stretch;
		}

		.title-description-copy,
		.title-description-action {
			width: 100%;
		}

		.title-description-action > :global(*) {
			width: 100%;
		}
	}
</style>
