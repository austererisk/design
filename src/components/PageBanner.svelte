<script lang="ts">
	import type { Snippet } from 'svelte';
	import MessageBlock from '../primitives/MessageBlock.svelte';
	import type { SeverityTypes } from '../lib/types/ui.js';

	interface Props {
		message: string;
		title?: string;
		severity?: SeverityTypes;
		role?: 'alert' | 'status';
		children?: Snippet;
	}

	let { message, title, severity = 'default', role, children }: Props = $props();
</script>

<div class="page-banner">
	<MessageBlock {title} {message} {severity} {role} fullWidth>
		{#snippet action()}
			{@render children?.()}
		{/snippet}
	</MessageBlock>
</div>

<style>
	.page-banner {
		padding: var(--spacing-md) var(--spacing-md) 0;
	}
</style>
