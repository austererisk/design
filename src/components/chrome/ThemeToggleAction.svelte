<script lang="ts">
    import { onMount } from "svelte";
    import DevicesIcon from "@tabler/icons-svelte-runes/icons/devices";
    import { themeStore } from '../../lib/store/theme.svelte.js';
    import ActionButton from "../../primitives/buttons/ButtonAction.svelte";

    let hydrated = $state(false);
    onMount(() => {
        hydrated = true;
    });
    const icon = $derived(hydrated ? themeStore.getIcon() : DevicesIcon);
</script>

<ActionButton
    {icon}
    onclick={() => themeStore.toggleTheme()}
    label="Theme"
/>
