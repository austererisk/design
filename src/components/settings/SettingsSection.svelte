<script lang="ts">
	import type { Snippet } from "svelte";
	import TitleDescriptionHeader from "../TitleDescriptionHeader.svelte";

	interface Props {
		title: string;
		description?: string | undefined;
		action?: Snippet | undefined;
		children?: Snippet | undefined;
	}

	let { title, description, action, children }: Props = $props();
</script>

<section class="settings-section">
	<TitleDescriptionHeader {title} {description} {action} class="settings-section-header" />
	{#if children}
		<div class="settings-section-content">
			{@render children()}
		</div>
	{/if}
</section>

<style>
	.settings-section {
		box-sizing: border-box;
		display: flex;
		width: 100%;
		flex-direction: column;
		gap: var(--spacing-md);
		padding: var(--spacing-md) var(--spacing-lg);
		border-bottom: var(--border-default);
	}

	.settings-section :global(.settings-section-header) :global(h2) {
		font-size: var(--font-size-lg);
	}

	.settings-section-content {
		width: 100%;
		min-width: 0;
	}

	@media screen and (max-width: 768px) {
		.settings-section {
			padding: var(--spacing-md);
		}
	}
</style>
