<script lang="ts">
	import DocsTopicPage from "./DocsTopicPage.svelte";
	import type { Topic } from '../../lib/types/content.js';

	type Props = {
		topic: Topic;
	};

	const { topic }: Props = $props();
</script>

<DocsTopicPage {topic} />
