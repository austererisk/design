<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		busy?: boolean;
		class?: string;
		children: Snippet;
	}

	let { busy = false, class: className = '', children }: Props = $props();
</script>

<div
	data-dialog-actions
	class={className ? `p-modal__footer ${className}` : 'p-modal__footer'}
	aria-busy={busy || undefined}
>
	{@render children()}
</div>
