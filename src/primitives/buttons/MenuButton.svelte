<script lang="ts">
	import IconChevronDown from '@tabler/icons-svelte-runes/icons/chevron-down';

	interface Props {
		label: string;
		ariaLabel?: string;
		expanded?: boolean;
		onclick?: () => void;
	}

	let { label, ariaLabel = label, expanded = false, onclick }: Props = $props();
</script>

<button
	type="button"
	class="menu-button"
	aria-label={ariaLabel}
	aria-haspopup="menu"
	aria-expanded={expanded}
	{onclick}
>
	<span class="menu-button-label">{label}</span>
	<IconChevronDown size={16} stroke={1.5} aria-hidden="true" />
</button>

<style>
	.menu-button {
		display: flex;
		min-width: 0;
		align-items: center;
		gap: var(--spacing-sm);
		max-width: min(38ch, 50vw);
		min-height: var(--height-button);
		padding: 0 var(--spacing-sm);
		border: 1px solid transparent;
		border-radius: var(--border-radius);
		background: transparent;
		color: var(--color-text-primary);
		font: inherit;
		cursor: pointer;
	}

	.menu-button:hover,
	.menu-button:active {
		background: var(--color-bg-hover);
	}

	.menu-button:focus-visible {
		outline: 2px solid var(--color-focus);
		outline-offset: 2px;
	}

	.menu-button-label {
		overflow: hidden;
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.menu-button :global(svg) {
		flex: 0 0 auto;
		color: var(--color-text-secondary);
	}

	@media (max-width: 1024px) {
		.menu-button {
			max-width: 55vw;
		}
	}
</style>
