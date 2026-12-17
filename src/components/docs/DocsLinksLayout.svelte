<script lang="ts">
	import type { LessonLink } from '../../lib/types/search.js';

	type Props = {
		links: LessonLink[];
	};

	const { links }: Props = $props();
</script>

<div class={["form-grid", "full-width"]}>
	{#each links as toplevelLink (toplevelLink.href)}
		<div class={["v-stack", "child-span-4", "toplevel-link"]}>
			<a
				class={["link", "first-level"]}
				href={toplevelLink.href}
				target={toplevelLink.newTab ? "_blank" : undefined}
				rel={toplevelLink.newTab ? "noopener noreferrer" : undefined}
				>{toplevelLink.title}</a
			>
			{#if toplevelLink.children}
				<div class="v-stack">
					{#each toplevelLink.children as secondLevelLink (secondLevelLink.href)}
						<a
							class={["link", "second-level"]}
							href={secondLevelLink.href}
							target={secondLevelLink.newTab
								? "_blank"
								: undefined}
							rel={secondLevelLink.newTab
								? "noopener noreferrer"
								: undefined}>{secondLevelLink.title}</a
						>
						{#if secondLevelLink.children}
							<div class="v-stack">
								{#each secondLevelLink.children as thirdLevelLink (thirdLevelLink.href)}
									<a
										class={["link", "third-level"]}
										href={thirdLevelLink.href}
										target={thirdLevelLink.newTab
											? "_blank"
											: undefined}
										rel={thirdLevelLink.newTab
											? "noopener noreferrer"
											: undefined}
										>{thirdLevelLink.title}</a
									>
								{/each}
							</div>
						{/if}
					{/each}
				</div>
			{/if}
		</div>
	{/each}
</div>

<style>
	.link {
		text-decoration: none;
		color: var(--color-text-primary);
		&:hover {
			text-decoration: underline;
		}
	}

	.first-level {
		font-weight: var(--font-weight-medium);
	}
	.second-level {
		font-weight: var(--font-weight-normal);
		margin-left: var(--spacing-sm);
	}
	.third-level {
		font-weight: var(--font-weight-normal);
		margin-left: var(--spacing-md);
	}
</style>
