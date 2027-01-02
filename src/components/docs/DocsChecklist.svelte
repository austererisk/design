<script lang="ts">
	import DocsPageHeader from "./DocsPageHeader.svelte";
	import PageWrapper from "./DocsPageWrapper.svelte";

	type ChecklistItem = {
		label: string;
		description?: string | undefined;
		quantity?: number | string | undefined;
		uom?: string | undefined;
	};

	type ChecklistGroup = {
		title: string;
		description: string;
		items: ChecklistItem[];
	};

	type Checklist = {
		path: string;
		title: string;
		groups: ChecklistGroup[];
	};

	type Props = {
		checklist: Checklist;
	};

	const { checklist }: Props = $props();
</script>

<PageWrapper>
	<DocsPageHeader title={checklist.title} />
	<div class="v-stack-lg">
		{#each checklist.groups as group (group.title)}
			<section>
				<h2>{group.title}</h2>
				{#if group.description && group.description !== "TBA"}
					<p>{group.description}</p>
				{/if}
				<ul>
					{#each group.items as item (item.label)}
						<li>
							{item.label}
							{#if item.quantity != null}
								({item.quantity}{#if item.uom}
									{item.uom}{/if})
							{/if}
							{#if item.description}
								: {item.description}
							{/if}
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>
</PageWrapper>
