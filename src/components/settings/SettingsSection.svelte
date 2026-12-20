<script lang="ts">
	import type { Snippet } from "svelte";
	import Title from "../../primitives/Title.svelte";
	import Description from "../../primitives/Description.svelte";

	interface Props {
		title: string;
		description?: string | undefined;
		action?: Snippet | undefined;
		children?: Snippet | undefined;
	}

	let { title, description, action, children }: Props = $props();
</script>

<section class="settings-section">
	<div class="settings-section-header">
		<div class="settings-section-copy v-stack-xs">
			<Title>{title}</Title>
			{#if description}
				<Description>{description}</Description>
			{/if}
		</div>
		{#if action}
			<div class="settings-section-action">
				{@render action()}
			</div>
		{/if}
	</div>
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

	.settings-section-header {
		display: flex;
		width: 100%;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--spacing-md);
	}

	.settings-section-copy {
		min-width: 0;
	}

	.settings-section-action {
		flex-shrink: 0;
	}

	.settings-section-content {
		width: 100%;
		min-width: 0;
	}

	@media (max-width: 768px) {
		.settings-section {
			padding: var(--spacing-md);
		}

		.settings-section-header {
			flex-direction: column;
			align-items: stretch;
		}

		.settings-section-copy,
		.settings-section-action {
			width: 100%;
		}

		.settings-section-action > :global(*) {
			width: 100%;
		}
	}
</style>
