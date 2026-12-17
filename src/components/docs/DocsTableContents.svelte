<script lang="ts">
	import type { Heading, Topic } from '../../lib/types/content.js';
	import Description from "../../primitives/Description.svelte";

	type Props = {
		topic: Topic;
	};

	const { topic }: Props = $props();

	function headingLabel(h: Heading): string {
		return "title" in h && h.title !== undefined && h.title !== ""
			? h.title
			: "text" in h && h.text !== undefined
				? h.text
				: "";
	}

	function flatIndentStyle(level: number | undefined): string | undefined {
		if (level === undefined || level <= 2) return undefined;
		return `calc(var(--spacing-sm) * ${level - 2})`;
	}
</script>

<div class={["v-stack-xs", "toc", "no-print"]}>
	<Description>Table of Contents</Description>
	<div class={["v-stack-xs", "toc-container"]}>
		{#each topic.headings ?? [] as heading (heading.id)}
			{#if "children" in heading && heading.children && heading.children.length > 0}
				<a href="#{heading.id}" class="toc-link"
					>{headingLabel(heading)}</a
				>
				<div class={["v-stack-xs", "toc-children"]}>
					{#each heading.children as child (child.id)}
						<a href="#{child.id}" class="toc-link toc-child-link"
							>{headingLabel(child)}</a
						>
						{#if child.children && child.children.length > 0}
							<div class={["v-stack-xs", "toc-children"]}>
								{#each child.children as grandchild (grandchild.id)}
									<a
										href="#{grandchild.id}"
										class="toc-link toc-child-link"
										>{headingLabel(grandchild)}</a
									>
								{/each}
							</div>
						{/if}
					{/each}
				</div>
			{:else}
				<a
					href="#{heading.id}"
					class="toc-link"
					class:toc-child-link={heading.level !== undefined &&
						heading.level > 2}
					style:padding-inline-start={flatIndentStyle(heading.level)}
				>
					{headingLabel(heading)}
				</a>
			{/if}
		{/each}
	</div>
</div>

<style>
	.toc {
		line-height: 1.25;
	}

	.toc-container {
		padding-left: var(--spacing-md);
	}

	.toc-link {
		text-decoration: none;
		font-size: var(--font-size-sm);
		color: var(--color-text-secondary);
		font-weight: var(--font-weight-medium);
	}

	.toc-link:hover {
		text-decoration: underline;
	}

	.toc-children {
		padding-left: var(--spacing-sm);
	}

	.toc-child-link {
		font-weight: var(--font-weight-normal);
	}
</style>
