<script lang="ts">
	import MapOverlay from './MapOverlay.svelte';

	interface FeatureLink {
		label: string;
		href: string;
	}

	interface Props {
		count: number;
		items: FeatureLink[];
		summaryLabel?: string;
		limitNote?: string;
	}

	let { count, items, summaryLabel = 'Map features', limitNote }: Props = $props();
</script>

<MapOverlay placement="top-start">
	<details class="map-features">
		<summary>{summaryLabel} ({count})</summary>
		{#if limitNote}
			<p class="map-features-note">{limitNote}</p>
		{/if}
		<ul>
			{#each items as entry, index (index)}
				<li><a href={entry.href}>{entry.label}</a></li>
			{/each}
		</ul>
	</details>
</MapOverlay>

<style>
	.map-features {
		padding: var(--spacing-sm);
		border: var(--border-default);
		border-radius: var(--border-radius);
		background: var(--color-bg-primary);
		color: var(--color-text-primary);
		font-size: var(--font-size-md);
	}

	.map-features summary {
		box-sizing: border-box;
		min-height: var(--height-button);
		border: var(--border-width) solid transparent;
		border-radius: var(--border-radius);
		cursor: pointer;
		font-weight: var(--font-weight-medium);
	}

	.map-features summary:focus-visible {
		border-color: var(--color-focus);
	}

	.map-features-note {
		margin: 0 0 var(--spacing-sm);
		color: var(--color-text-secondary);
		font-size: var(--font-size-sm);
	}

	ul {
		margin: 0;
		padding-inline-start: var(--spacing-md);
	}

	a {
		display: inline-flex;
		align-items: center;
		min-height: var(--height-button);
		color: var(--color-text-primary);
	}
</style>
