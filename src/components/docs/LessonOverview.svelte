<script lang="ts">
	type LessonTopic = {
		title: string;
		path: string;
	};

	type Lesson = {
		title: string;
		path: string;
		content?: string | undefined;
		topics?: LessonTopic[] | undefined;
	};

	type Props = {
		lesson: Lesson;
		/** Kept for call-site compatibility; layout owns the column span. */
		span?: number | undefined;
	};

	const { lesson }: Props = $props();
</script>

<article class="lesson-overview v-stack-md">
	<h1>{lesson.title}</h1>

	{#if lesson.content}
		<div class="prose">
			{@html lesson.content}
		</div>
	{/if}

	{#if lesson.topics?.length}
		<ul class="v-stack-xs">
			{#each lesson.topics as topic (topic.path)}
				<li>
					<a href={`/${lesson.path}/${topic.path}`}>{topic.title}</a>
				</li>
			{/each}
		</ul>
	{/if}
</article>
