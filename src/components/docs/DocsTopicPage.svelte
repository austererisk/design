<script lang="ts">
	import { onMount } from "svelte";
	import { DateFormatter, parseDate } from "@internationalized/date";
	import type { TopicView } from '../../lib/types/content.js';
	import { timezoneStore } from '../../lib/store/timezoneStore.js';
	import PageWrapper from "./DocsPageWrapper.svelte";
	import TableContents from "./DocsTableContents.svelte";
	import DocsPageHeader from "./DocsPageHeader.svelte";
	import PrintButton from "../../primitives/buttons/PrintButton.svelte";

	type Props = {
		topic: TopicView;
	};

	const { topic }: Props = $props();
	let hydrated = $state(false);
	onMount(() => {
		hydrated = true;
	});

	/**
	 * `updated` is a date-only string. Parsing it as an instant and formatting in
	 * the browser zone shifts the day for users west of UTC, so keep the calendar
	 * date and format it in the app's zone.
	 */
	const updatedLabel = $derived.by(() => {
		const zone = hydrated ? timezoneStore.current : "UTC";
		try {
			return new DateFormatter("en-US", {
				year: "numeric",
				month: "numeric",
				day: "numeric",
				timeZone: zone,
			}).format(parseDate(topic.updated).toDate(zone));
		} catch {
			return topic.updated;
		}
	});

	function isExternalUrl(url: string) {
		return url.startsWith("http");
	}
</script>

<PageWrapper>
	<DocsPageHeader title={topic.title} />
	{#if topic.description}
		<p>{topic.description}</p>
	{/if}
	{#if topic.headings?.length}
		<TableContents {topic} />
	{/if}
	{#if topic.content}
		<div class="prose">
			{@html topic.content}
		</div>
	{/if}
	{#if topic.references?.length}
		<div class="prose references">
			<h2>References and further reading</h2>
			<ul>
				{#each topic.references as reference (reference.url)}
					<li>
						<a
							href={reference.url}
							{...isExternalUrl(reference.url)
								? {
										target: "_blank",
										rel: "noopener noreferrer",
									}
								: {}}>{reference.title}</a
						>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
	<small>Last updated: {updatedLabel}</small>
	<PrintButton title={topic.title} />
</PageWrapper>

<style>
	.references {
		margin-top: var(--spacing-lg);
	}
</style>
