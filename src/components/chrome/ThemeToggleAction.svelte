<script lang="ts">
    import { themeStore } from '../../lib/store/theme.svelte.js';
    import ActionButton from "../../primitives/buttons/ButtonAction.svelte";
</script>

<ActionButton
    icon={themeStore.getIcon()}
    onclick={() => themeStore.toggleTheme()}
    label="Theme"
/>
