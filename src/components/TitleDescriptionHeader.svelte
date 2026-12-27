<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import type { UnpluginIcon } from "../lib/types/ui.js";
	import Title from "../primitives/Title.svelte";
	import Description from "../primitives/Description.svelte";
	import HelpLink from "../primitives/HelpLink.svelte";

	type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

	type Props = {
		title?: string | undefined;
		description?: string | undefined;
		level?: HeadingLevel | undefined;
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
		level = 2,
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
	<div class="title-description-layout">
		{#if title || description || helpDocId}
			<div class="title-description-copy v-stack-xs">
				{#if title || helpDocId}
					<div class="h-stack-xs">
						{#if title}
							<Title {icon} {level} wrap {titleProps}>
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
</div>

<style>
	.title-description-header {
		width: 100%;
		container-name: title-description-header;
		container-type: inline-size;
	}

	.title-description-layout {
		display: flex;
		flex-wrap: wrap;
		width: 100%;
		justify-content: space-between;
		align-items: flex-start;
		gap: var(--spacing-md);
	}

	.title-description-copy {
		flex: 1 1 16rem;
		min-width: 0;
	}

	.title-description-action {
		flex: 0 0 auto;
		max-width: 100%;
	}

	@container title-description-header (max-width: 30rem) {
		.title-description-layout {
			flex-direction: column;
			align-items: stretch;
		}

		.title-description-copy,
		.title-description-action {
			flex: 0 0 auto;
			width: 100%;
		}

		.title-description-action > :global(*) {
			width: 100%;
		}
	}
</style>
