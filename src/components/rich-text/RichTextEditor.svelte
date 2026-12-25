<script lang="ts">
	import { untrack } from 'svelte';
	import { defineBasicExtension } from 'prosekit/basic';
	import { createEditor, union, type Extension } from 'prosekit/core';
	import { defineReadonly } from 'prosekit/extensions/readonly';
	import { ProseKit } from 'prosekit/svelte';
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
		{@attach editor.mount}
		class="rich-text-editor prose"
		data-field={editable ? "" : undefined}
		data-view={editable ? "form" : undefined}
		data-field-layout={editable ? "grow" : undefined}
		inert={busy}
		aria-busy={busy}
	></div>
</ProseKit>

<style>
	.rich-text-editor {
		box-sizing: border-box;
		width: 100%;
		min-height: 100%;
		font-size: var(--font-size-md);
		white-space: pre-wrap;
		word-wrap: break-word;
		font-variant-ligatures: none;
		font-feature-settings: "liga" 0;
		position: relative;
	}

	.rich-text-editor[data-field] {
		min-height: 7rem;
		padding: var(--padding-field);
		padding-block: var(--spacing-sm);
		background: var(--color-bg-primary);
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
