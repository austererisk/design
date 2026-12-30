<script lang="ts">
	import ContextSwitcher from './ContextSwitcher.svelte';
	import type { ContextSwitcherItem } from '../lib/types/ui.js';

	interface Props {
		items: ContextSwitcherItem[];
		activeId: string;
		open?: boolean | undefined;
		onSelect?: (item: ContextSwitcherItem) => void;
	}

	let {
		items,
		activeId,
		open = $bindable(false),
		onSelect = () => undefined,
	}: Props = $props();
</script>

<ContextSwitcher bind:open {items} {activeId} {onSelect} label="Switch context">
	{#snippet leading(item)}
		<span class="test-leading" data-id={item.id}>{item.label.slice(0, 1)}</span>
	{/snippet}
</ContextSwitcher>
