<script lang="ts">
	import NavLink from "../../primitives/buttons/NavLink.svelte";

	interface Item {
		label: string;
		href: string;
	}

	interface Props {
		items: Item[];
		activePath: string;
		nested?: boolean;
	}

	let { items, activePath, nested = false }: Props = $props();
</script>

<div class={nested ? 'settings-panel settings-panel-nested' : 'settings-panel'}>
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

	.settings-panel-nested {
		min-height: 0;
		padding: 0;
		gap: 0;
	}

	.settings-nav {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
	}
</style>
