<script lang="ts">
    import type { Snippet } from "svelte";

    type Props = {
        children: Snippet;
    };

    const { children }: Props = $props();
</script>

<!-- Full-width shell so the scroll parent (main) scrollbar stays on the screen edge; .container limits line length -->
<div class="page-wrapper-outer full-width">
    <div class={["page-wrapper", "v-stack-md", "full-width", "container", "prose"]}>
        {@render children?.()}
    </div>
</div>

<style>
    .page-wrapper-outer {
        box-sizing: border-box;
        height: 100%;
    }

    .page-wrapper {
        padding-block: var(--spacing-lg);
        height: 100%;
    }

    @media screen and (max-width: 768px) {
        .page-wrapper {
            padding-block: var(--spacing-md);
        }
    }
</style>
