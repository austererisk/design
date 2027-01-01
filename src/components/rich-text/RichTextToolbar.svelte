<script lang="ts">
	import type { BasicExtension } from 'prosekit/basic';
	import type { Editor } from 'prosekit/core';
	import { useEditorDerivedValue } from 'prosekit/svelte';
	import IconLink from '@tabler/icons-svelte-runes/icons/link';
	import IconList from '@tabler/icons-svelte-runes/icons/list';
	import IconListNumbers from '@tabler/icons-svelte-runes/icons/list-numbers';
	import Button from '../../primitives/buttons/Button.svelte';
	import ButtonAction from '../../primitives/buttons/ButtonAction.svelte';
	import TextField from '../../primitives/fields/TextField.svelte';
	import { normalizeLinkHref } from '../../lib/rich-text.js';

	function activeLinkHref(editor: Editor<BasicExtension>): string {
		const { state } = editor;
		const linkType = state.schema.marks.link;
		if (!linkType) return '';
		const { selection, doc, storedMarks } = state;
		let href = '';
		if (!selection.empty) {
			doc.nodesBetween(selection.from, selection.to, (node) => {
				if (href) return false;
				const mark = node.marks.find((candidate) => candidate.type === linkType);
				if (mark && typeof mark.attrs.href === 'string') href = mark.attrs.href;
				return undefined;
			});
		}
		if (href) return href;
		const mark =
			doc.resolve(selection.from).marks().find((candidate) => candidate.type === linkType) ??
			storedMarks?.find((candidate) => candidate.type === linkType);
		return mark && typeof mark.attrs.href === 'string' ? mark.attrs.href : '';
	}

	function rovingToolbar(node: HTMLElement): (() => void) | void {
		if ('focusGroup' in HTMLElement.prototype) return;
		const items = () =>
			Array.from(node.querySelectorAll<HTMLButtonElement>('button:not([disabled])'));
		const initial = items();
		initial.forEach((button, index) => {
			button.tabIndex = index === 0 ? 0 : -1;
		});
		function handleFocusIn(event: FocusEvent): void {
			const target = event.target;
			if (!(target instanceof HTMLButtonElement) || !node.contains(target)) return;
			for (const button of items()) button.tabIndex = button === target ? 0 : -1;
		}
		function handleKeyDown(event: KeyboardEvent): void {
			const target = event.target;
			if (!(target instanceof HTMLButtonElement) || !node.contains(target)) return;
			const buttons = items();
			const index = buttons.indexOf(target);
			if (index < 0) return;
			const rtl = getComputedStyle(node).direction === 'rtl';
			let next = -1;
			if (event.key === 'ArrowRight') next = (index + (rtl ? -1 : 1) + buttons.length) % buttons.length;
			else if (event.key === 'ArrowLeft') next = (index + (rtl ? 1 : -1) + buttons.length) % buttons.length;
			else if (event.key === 'Home') next = 0;
			else if (event.key === 'End') next = buttons.length - 1;
			if (next < 0) return;
			event.preventDefault();
			buttons[next]?.focus();
		}
		node.addEventListener('focusin', handleFocusIn);
		node.addEventListener('keydown', handleKeyDown);
		return () => {
			node.removeEventListener('focusin', handleFocusIn);
			node.removeEventListener('keydown', handleKeyDown);
		};
	}

	const uid = $props.id();
	const linkEditorId = `${uid}-link-editor`;

	function buildToolbar(editor: Editor<BasicExtension>) {
		const toggleList = editor.commands.toggleList;
		const toggleLink = editor.commands.toggleLink;
		const linkActive = editor.marks.link.isActive();
		return {
			bulletList: {
				active: editor.nodes.list.isActive({ kind: 'bullet' }),
				canExec: toggleList.canExec({ kind: 'bullet' }),
				run: () => {
					toggleList({ kind: 'bullet' });
				}
			},
			orderedList: {
				active: editor.nodes.list.isActive({ kind: 'ordered' }),
				canExec: toggleList.canExec({ kind: 'ordered' }),
				run: () => {
					toggleList({ kind: 'ordered' });
				}
			},
			link: {
				active: linkActive,
				href: linkActive ? activeLinkHref(editor) : '',
				canExec: toggleLink.canExec({ href: 'https://example.com' }),
				apply: (href: string) => {
					if (editor.marks.link.isActive()) {
						if (editor.state.selection.empty) editor.commands.expandLink();
						editor.commands.addLink({ href });
					} else {
						editor.commands.toggleLink({ href });
					}
					editor.focus();
				},
				remove: () => {
					if (editor.state.selection.empty) editor.commands.expandLink();
					editor.commands.removeLink();
					editor.focus();
				}
			},
			focusEditor: () => editor.focus()
		};
	}

	const toolbarState = useEditorDerivedValue<BasicExtension, ReturnType<typeof buildToolbar>>(
		buildToolbar
	);
	const toolbar = $derived($toolbarState);

	let linkOpen = $state(false);
	let linkValue = $state('');
	let linkError = $state('');
	let linkForm = $state<HTMLFormElement | null>(null);

	$effect(() => {
		if (!linkOpen) return;
		const input = linkForm?.querySelector<HTMLInputElement>('input');
		if (!input) return;
		input.focus();
		input.select();
	});

	function openLinkEditor(): void {
		if (linkOpen) {
			linkOpen = false;
			linkError = '';
			toolbar.focusEditor();
			return;
		}
		linkValue = toolbar.link.href;
		linkError = '';
		linkOpen = true;
	}

	function closeLinkEditor(focusEditor: boolean): void {
		linkOpen = false;
		linkError = '';
		if (focusEditor) toolbar.focusEditor();
	}

	function applyLink(event: SubmitEvent): void {
		event.preventDefault();
		const href = normalizeLinkHref(linkValue);
		if (!href) {
			linkError = 'Enter a valid http, https, or mailto link.';
			return;
		}
		if (toolbar.link.active && toolbar.link.href === href) {
			closeLinkEditor(true);
			return;
		}
		toolbar.link.apply(href);
		linkOpen = false;
	}

	function removeLink(): void {
		toolbar.link.remove();
		linkOpen = false;
		linkError = '';
	}
</script>

<div
	class="rich-text-toolbar"
	role="toolbar"
	aria-label="Text formatting"
	{@attach rovingToolbar}
	{...({ focusgroup: 'toolbar wrap' } as Record<string, string>)}
>
	<div class="rich-text-toolbar-group" role="group" aria-label="Lists">
		<ButtonAction
			label="Bullet list"
			icon={IconList}
			active={toolbar.bulletList.active}
			aria-pressed={toolbar.bulletList.active}
			aria-disabled={!toolbar.bulletList.canExec}
			onclick={toolbar.bulletList.run}
		/>
		<ButtonAction
			label="Numbered list"
			icon={IconListNumbers}
			active={toolbar.orderedList.active}
			aria-pressed={toolbar.orderedList.active}
			aria-disabled={!toolbar.orderedList.canExec}
			onclick={toolbar.orderedList.run}
		/>
	</div>
	<span class="rich-text-toolbar-separator" role="separator" aria-orientation="vertical"></span>
	<div class="rich-text-toolbar-group" role="group" aria-label="Link">
		<ButtonAction
			label="Link"
			icon={IconLink}
			active={linkOpen || toolbar.link.active}
			aria-expanded={linkOpen}
			aria-controls={linkEditorId}
			aria-disabled={!toolbar.link.canExec && !toolbar.link.active}
			onclick={openLinkEditor}
		/>
	</div>
</div>

{#if linkOpen}
	<form
		bind:this={linkForm}
		id={linkEditorId}
		class="rich-text-link-editor"
		aria-label="Edit link"
		onsubmit={applyLink}
	>
		<div class="rich-text-link-field">
			<TextField
				name="link-url"
				controlled
				value={linkValue}
				oninput={(event) => {
					linkValue = (event.currentTarget as HTMLInputElement).value;
					if (linkError) linkError = '';
				}}
				onkeydown={(event: KeyboardEvent) => {
					if (event.key !== 'Escape') return;
					event.preventDefault();
					closeLinkEditor(true);
				}}
				aria-label="Link URL"
				autocomplete="url"
				placeholder="https://example.com"
				error={linkError || undefined}
			/>
		</div>
		<div class="rich-text-link-actions">
			<Button label="Apply" variant="primary" type="submit" />
			{#if toolbar.link.active}
				<Button label="Remove" onclick={removeLink} />
			{/if}
			<Button label="Cancel" onclick={() => closeLinkEditor(true)} />
		</div>
	</form>
{/if}

<style>
	.rich-text-toolbar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--spacing-xs);
		padding: calc(var(--spacing-xs) * 0.5) var(--spacing-sm);
		border-bottom: var(--border-default);
	}
	.rich-text-toolbar-group {
		display: inline-flex;
		align-items: center;
		gap: calc(var(--spacing-xs) * 0.5);
	}
	.rich-text-toolbar-separator {
		align-self: stretch;
		inline-size: 0;
		border-inline-start: var(--border-default);
		margin-inline: calc(var(--spacing-xs) * 0.5);
	}
	.rich-text-link-editor {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		gap: var(--spacing-xs);
		padding: var(--spacing-xs) var(--spacing-sm);
		border-bottom: var(--border-default);
	}
	.rich-text-link-field {
		flex: 1 1 14rem;
		min-inline-size: 0;
	}
	.rich-text-link-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--spacing-xs);
	}
</style>
