<script lang="ts">
	import MapOverlay from './MapOverlay.svelte';

	interface Props {
		message: string;
		role?: 'alert' | 'status';
		tone?: 'default' | 'error';
	}

	let { message, role = 'status', tone = 'default' }: Props = $props();
</script>

<MapOverlay placement="bottom-end">
	<p class="map-status" data-tone={tone} {role}>{message}</p>
</MapOverlay>

<style>
	.map-status {
		margin: 0;
		padding: var(--spacing-md);
		border: var(--border-default);
		border-radius: var(--border-radius);
		background: var(--color-bg-primary);
		color: var(--color-text-primary);
		font-size: var(--font-size-sm);
	}

	.map-status[data-tone="error"] {
		background: var(--color-bg-hover);
	}
</style>
