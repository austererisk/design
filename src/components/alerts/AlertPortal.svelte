<script lang="ts">
	import { flip } from "svelte/animate";
	import { fly, fade } from "svelte/transition";
	import {
		defaultFade,
		defaultTransitionTime
	} from "../../lib/helpers/transitions.js";
	import { alerts } from "./alerts";
</script>

<aside
	class="alert-portal"
	role="region"
	aria-label="Notifications"
	aria-live="polite"
	aria-atomic="false"
>
	{#each alerts.items as alert (alert.config.id)}
		<div
			animate:flip={{ duration: defaultTransitionTime }}
			in:fly={{ duration: defaultTransitionTime, x: 20 }}
			out:fade={defaultFade}
			use:alerts.actions.render={alert}
		></div>
	{/each}
</aside>

<style>
	.alert-portal {
		z-index: var(--z-index-alert);
		position: fixed;
		inset-block-end: 0;
		inset-inline-end: var(--spacing-sm);
		display: flex;
		/* Oldest (first in items) at bottom; newer alerts stack upward. */
		flex-direction: column-reverse;
		align-items: flex-end;
		gap: var(--spacing-sm);
		max-height: 100dvh;
		padding-block: var(--spacing-sm);
		box-sizing: border-box;
		pointer-events: none;
		overflow: hidden;
	}
</style>
