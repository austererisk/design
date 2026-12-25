<script lang="ts">
	import { flip } from "svelte/animate";
	import { fly, fade } from "svelte/transition";
	import {
		defaultFade,
		defaultTransitionTime
	} from "../../lib/helpers/transitions.js";
	import { alerts } from "./alerts";

	const reducedMotion =
		typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
	const flipParams = reducedMotion ? { duration: 0 } : { duration: defaultTransitionTime };
	const flyParams = reducedMotion ? { duration: 0 } : { duration: defaultTransitionTime, x: 20 };
	const fadeParams = reducedMotion ? { duration: 0 } : defaultFade;
</script>

<aside
	class="alert-portal"
	role="region"
	aria-label="Notifications"
	aria-live="polite"
	aria-atomic="false"
>
	{#each alerts.items as alert (alert.config.id)}
		{const AlertComponent = $derived(alert.render.component)}
		<div
			animate:flip={flipParams}
			in:fly={flyParams}
			out:fade={fadeParams}
		>
			<AlertComponent {...alert.render.props()} />
		</div>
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
