<script lang="ts">
	import type { Snippet } from 'svelte';
	import MessageBlock from '../primitives/MessageBlock.svelte';
	import type { SeverityTypes } from '../lib/types/ui.js';

	interface Props {
		message: string;
		title?: string;
		severity?: SeverityTypes;
		role?: 'alert' | 'status';
		gutter?: 'md' | 'lg';
		/** Supplemental content rendered below the banner message. */
		children?: Snippet;
	}

	let {
		message,
		title,
		severity = 'default',
		role,
		gutter = 'md',
		children
	}: Props = $props();
</script>

<div class="page-banner" data-gutter={gutter}>
	<MessageBlock {title} {message} {severity} {role} fullWidth body={children} />
</div>

<style>
	.page-banner {
		padding: var(--spacing-md) var(--spacing-md) 0;
	}

	.page-banner[data-gutter="lg"] {
		padding: var(--spacing-lg) var(--spacing-lg) 0;
	}

	@media screen and (max-width: 1024px) {
		.page-banner[data-gutter="lg"] {
			padding: var(--spacing-md) var(--spacing-md) 0;
		}
	}
</style>
