<script lang="ts">
	type Props = {
		markdown: string;
		title?: string | undefined;
		logos?: string[] | undefined;
	};

	const { markdown, title = "", logos = [] }: Props = $props();
</script>

{#key markdown}
	{#await import("./PresentationDeck.svelte")}
		<p class="presentation-loading">Loading presentation…</p>
	{:then { default: PresentationDeck }}
		<PresentationDeck {markdown} {title} {logos} />
	{:catch}
		<p class="presentation-loading">Unable to load presentation.</p>
	{/await}
{/key}

<style>
	.presentation-loading {
		margin: var(--spacing-xl);
		color: var(--color-text-secondary);
	}
</style>
