<script lang="ts">
	type Props = {
		title: string;
		icon?: string | undefined;
	};

	const { title, icon }: Props = $props();
</script>

<div class="page-header">
	{#if icon}
		{@html icon}
	{/if}
	<h1>{title}</h1>
</div>

<style>
	.page-header {
		display: flex;
		align-items: center;
		gap: var(--spacing-md);
		border-bottom: var(--border-default);
		margin-bottom: var(--spacing-lg);
	}

	.page-header h1 {
		font-size: var(--font-size-4xl);
		font-weight: var(--font-weight-bold);
		margin-bottom: var(--spacing-sm);
	}

	@media (max-width: 768px) {
		.page-header h1 {
			font-size: var(--font-size-2xl);
		}
	}
</style>
