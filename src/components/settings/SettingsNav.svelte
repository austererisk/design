<script lang="ts">
	import NavLink from "../../primitives/buttons/NavLink.svelte";

	interface Item {
		label: string;
		href: string;
	}

	interface Props {
		items: Item[];
		activePath: string;
	}

	let { items, activePath }: Props = $props();
</script>

<div class="settings-panel">
	<nav class="settings-nav" aria-label="Settings sections">
		{#each items as item (item.href)}
			<NavLink href={item.href} label={item.label} active={activePath === item.href} />
		{/each}
	</nav>
</div>

<style>
	.settings-panel {
		display: flex;
		min-height: 100%;
		flex-direction: column;
		gap: var(--spacing-md);
		padding: var(--spacing-md);
	}

	.settings-nav {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
	}
</style>
