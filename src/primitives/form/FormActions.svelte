<script lang="ts">
    import type { Snippet } from "svelte";

    const { children }: { children?: Snippet | undefined } = $props();
</script>

<div class={["child-span-12", "actions"]}>
    {@render children?.()}
</div>

<style>
    .actions {
        display: flex;
        flex-wrap: wrap;
        gap: var(--spacing-sm);
        justify-content: flex-end;
        align-items: center;
    }

    .actions > :global(*) {
        flex: 0 0 auto;
    }
</style>
