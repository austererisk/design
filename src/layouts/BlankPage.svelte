<script lang="ts">
	import type { Snippet } from "svelte";

	type Props = {
		children?: Snippet | undefined;
		/**
		 * Max width of the centered content lane. Auth / create-join cards need
		 * enough room that short MessageBlock copy does not wrap on desktop
		 * (where `--spacing-lg` is larger than on mobile).
		 */
		maxWidth?: string | undefined;
		logoSrc?: string | undefined;
		logoAlt?: string | undefined;
	};

	const {
		children,
		maxWidth = "32rem",
		logoSrc = "/logo.webp",
		logoAlt = "Logo",
	}: Props = $props();
</script>

<div data-loading="false" class="progress-backdrop">
	<div class="progress-logo-box">
		<img src={logoSrc} alt={logoAlt} class="progress-logo" />
	</div>
	<div class="progress-content" style:--blank-page-max-width={maxWidth}>
		{@render children?.()}
	</div>
</div>

<style>
	.progress-backdrop {
		position: fixed;
		inset: 0;
		min-height: 100dvh;
		overflow-y: auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		z-index: var(--z-index-progress);
		background-color: var(--color-bg-primary);
		padding: var(--spacing-lg);
		padding-top: var(--spacing-xl);
	}

	.progress-logo-box {
		flex-shrink: 0;
		/* Balanced bounds: wide logos capped at 4:3, tall and square capped by height. */
		width: calc(var(--spacing-2xl) * 4);
		height: calc(var(--spacing-2xl) * 3);
		max-height: calc(var(--spacing-2xl) * 3);
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		transition:
			opacity var(--transition-view-duration) var(--transition-view-easing),
			max-height var(--transition-view-duration) var(--transition-view-easing);
	}

	/* Hide logo when viewport shrinks (mobile keyboard open) so children get priority */
	@media (pointer: coarse) and (max-height: 450px) {
		.progress-logo-box {
			opacity: 0;
			max-height: 0;
		}
	}

	.progress-logo {
		max-width: 100%;
		max-height: 100%;
		width: auto;
		height: auto;
		object-fit: contain;
	}

	.progress-content {
		position: static;
		transform: none;
		margin-block: auto;
		display: flex;
		flex-direction: column;
		align-items: stretch;
		/* Definite width so MessageBlocks / Cards can size to content up to this lane. */
		width: min(100%, var(--blank-page-max-width, 32rem));
		padding: 0 var(--spacing-lg);
		box-sizing: border-box;
		flex-shrink: 0;
	}
</style>
