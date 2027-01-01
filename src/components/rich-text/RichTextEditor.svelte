<script lang="ts">
	import { untrack } from 'svelte';
	import { defineBasicExtension } from 'prosekit/basic';
	import { createEditor, union, type Extension } from 'prosekit/core';
	import { defineReadonly } from 'prosekit/extensions/readonly';
	import { ProseKit } from 'prosekit/svelte';
	import RichTextToolbar from './RichTextToolbar.svelte';
	import type { RichTextContent } from '../../lib/rich-text.js';

	type Props = {
		content: RichTextContent;
		/**
		 * Read once when the editor mounts. Remount the component to change mode.
		 */
		editable?: boolean;
		busy?: boolean;
		/**
		 * Extra ProseKit extension for callers that need extra node attributes
		 * or editor plugins. Combined with the basic extension on mount.
		 */
		extension?: Extension;
	};

	let { content, editable = true, busy = false, extension: extraExtension }: Props = $props();

	// The editor owns its document after mount. Read the initial props once.
	const initialContent = untrack(() => content);
	const initialEditable = untrack(() => editable);
	const initialExtraExtension = untrack(() => extraExtension);
	const baseExtension = initialEditable
		? defineBasicExtension()
		: union(defineBasicExtension(), defineReadonly());
	const extension = initialExtraExtension
		? union(baseExtension, initialExtraExtension)
		: baseExtension;
	const editor = createEditor({
		extension,
		defaultContent: initialContent
	});

	/** Return the current document JSON for callers that save explicitly. */
	export function getContent(): RichTextContent {
		return editor.getDocJSON();
	}
</script>

<ProseKit {editor}>
	<div
		class="rich-text-shell"
		data-field={editable ? "" : undefined}
		data-view={editable ? "form" : undefined}
		data-field-layout={editable ? "grow" : undefined}
		inert={busy}
		aria-busy={busy}
	>
		{#if initialEditable}
			<RichTextToolbar />
		{/if}
		<div {@attach editor.mount} class="rich-text-editor prose"></div>
	</div>
</ProseKit>

<style>
	.rich-text-shell {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		width: 100%;
		min-height: 100%;
	}

	.rich-text-shell[data-field] {
		min-height: 7rem;
		background: var(--color-bg-primary);
	}

	.rich-text-editor {
		box-sizing: border-box;
		flex: 1 1 auto;
		width: 100%;
		min-height: 100%;
		font-size: var(--font-size-md);
		white-space: pre-wrap;
		word-wrap: break-word;
		font-variant-ligatures: none;
		font-feature-settings: "liga" 0;
		position: relative;
	}

	.rich-text-shell[data-field] .rich-text-editor {
		padding: var(--padding-field);
		padding-block: var(--spacing-sm);
	}

	.rich-text-editor :global(prosekit-autocomplete-positioner),
	.rich-text-editor :global(prosekit-autocomplete-popup),
	.rich-text-editor :global(prosekit-inline-popover-positioner),
	.rich-text-editor :global(prosekit-inline-popover-popup) {
		border: none;
		outline: none;
		background: none;
	}
</style>
