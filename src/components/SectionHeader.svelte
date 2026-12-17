<script lang="ts">
    interface Props {
        title: string;
        description?: string | undefined;
    }
    const { title, description }: Props = $props();
</script>

<div class="v-stack-sm">
    <h2 class="grid-section-title">{title}</h2>
    {#if description}
        <p class="grid-section-description">{description}</p>
    {/if}
</div>

<style>
    .grid-section-title {
        font-size: var(--font-size-xl);
        font-weight: var(--font-weight-semibold);
        margin: 0;
        color: var(--color-text-primary);
    }

    .grid-section-description {
        font-size: var(--font-size-md);
        font-weight: var(--font-weight-normal);
        margin: 0;
        color: var(--color-text-secondary);
    }
</style>
