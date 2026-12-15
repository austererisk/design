<script lang="ts">
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';

	interface Item {
		value: string;
		label: string;
	}

	interface Props {
		items: Item[];
		value: string;
		label: string;
		onValueChange: (value: string) => void;
		content: Snippet<[Item]>;
	}

	let { items, value, label, onValueChange, content }: Props = $props();
</script>

<div class="p-tabs" data-design-tabs>
	<TabsPrimitive.Root {value} {onValueChange}>
		<TabsPrimitive.List aria-label={label} class="p-tabs__list" data-design-tabs-list>
			{#each items as item (item.value)}
				<div class="p-tabs__item">
					<TabsPrimitive.Trigger
						value={item.value}
						class="p-tabs__link"
						data-design-tabs-trigger
					>
						{item.label}
					</TabsPrimitive.Trigger>
				</div>
			{/each}
		</TabsPrimitive.List>

		{#each items as item (item.value)}
			<TabsPrimitive.Content value={item.value} data-design-tabs-content>
				{@render content(item)}
			</TabsPrimitive.Content>
		{/each}
	</TabsPrimitive.Root>
</div>
