<script lang="ts">
    import type { Snippet } from "svelte";

    type Props = {
        children: Snippet;
        maxWidth?: string | undefined;
    };

    const { children, maxWidth = "100%" }: Props = $props();
</script>

<div class="center" style="max-width: {maxWidth};">{@render children()}</div>

<style>
    .center {
        display: flex;
        justify-content: center;
        align-items: center;
        flex: 1;
        min-height: 0;
        height: 100%;
        margin: 0 auto;
        width: 100%;
    }
</style>
