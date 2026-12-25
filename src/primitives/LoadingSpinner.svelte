<script lang="ts">
    import Center from "./Center.svelte";

    type Props = {
        /** Optional status under the ring. Omit when the parent already shows copy. */
        message?: string | undefined;
        /** Accessible name announced for the loading status. */
        label?: string | undefined;
    };

    const { message, label = "Loading" }: Props = $props();
</script>

<Center>
    <div class="loading" role="status">
        <span class="visually-hidden">{label}</span>
        <div class="lds-ring" aria-hidden="true">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
        </div>
        {#if message}
            <p class="message">{message}</p>
        {/if}
    </div>
</Center>

<style>
    .loading {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--spacing-md);
    }

    .message {
        margin: 0;
        text-align: center;
        color: var(--color-text-secondary);
        font-size: var(--font-size-md);
    }

    .lds-ring {
        color: var(--color-text-secondary);
    }
    .lds-ring,
    .lds-ring div {
        box-sizing: border-box;
    }
    .lds-ring {
        display: inline-block;
        position: relative;
        width: var(--size-loading-spinner);
        height: var(--size-loading-spinner);
    }
    .lds-ring div {
        box-sizing: border-box;
        display: block;
        position: absolute;
        width: var(--size-loading-spinner-ring);
        height: var(--size-loading-spinner-ring);
        margin: var(--spacing-xs);
        border: var(--border-width-loading-spinner) solid currentColor;
        border-radius: 50%;
        animation: lds-ring var(--animation-duration-spin) cubic-bezier(0.5, 0, 0.5, 1) infinite;
        border-color: currentColor transparent transparent transparent;
    }
    .lds-ring div:nth-child(1) {
        animation-delay: -0.45s;
    }
    .lds-ring div:nth-child(2) {
        animation-delay: -0.3s;
    }
    .lds-ring div:nth-child(3) {
        animation-delay: -0.15s;
    }
    @keyframes lds-ring {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(360deg);
        }
    }
    @media (prefers-reduced-motion: reduce) {
        .lds-ring div {
            animation: none;
        }
    }
</style>
