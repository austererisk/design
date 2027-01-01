// @vitest-environment jsdom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import RichTextEditor from './RichTextEditor.svelte';
import type { RichTextContent } from '../../lib/rich-text.js';

const content: RichTextContent = {
	type: 'doc',
	content: [
		{
			type: 'paragraph',
			content: [{ type: 'text', text: 'Hello' }]
		}
	]
};

const target = document.createElement('div');
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
});

function button(label: string): HTMLButtonElement {
	const element = target.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);
	if (!element) throw new Error(`Missing ${label} button`);
	return element;
}

function formButton(label: string): HTMLButtonElement {
	const element = Array.from(target.querySelectorAll<HTMLButtonElement>('form button')).find(
		(candidate) => candidate.textContent?.trim() === label
	);
	if (!element) throw new Error(`Missing ${label} form button`);
	return element;
}

async function settle(): Promise<void> {
	flushSync();
	await Promise.resolve();
	flushSync();
}

describe('RichTextToolbar', () => {
	it('toggles bullet and numbered lists and opens the link editor', async () => {
		mounted = mount(RichTextEditor, { target, props: { content } }) as Record<string, unknown>;
		flushSync();

		const bullet = button('Bullet list');
		bullet.click();
		await settle();
		expect(target.innerHTML).toContain('data-list-kind="bullet"');
		expect(bullet.getAttribute('aria-pressed')).toBe('true');

		button('Numbered list').click();
		await settle();
		expect(target.innerHTML).toContain('data-list-kind="ordered"');

		button('Link').click();
		flushSync();
		expect(target.querySelector('form[aria-label="Edit link"]')).not.toBeNull();
	});

	it('applies and removes a link with URL validation', async () => {
		mounted = mount(RichTextEditor, { target, props: { content } }) as Record<string, unknown>;
		flushSync();

		const editorElement = target.querySelector<HTMLElement>('.ProseMirror');
		const paragraph = editorElement?.querySelector('p');
		const text = paragraph?.firstChild;
		if (!editorElement || !paragraph || !text) throw new Error('Missing editor text');
		editorElement.focus();
		const range = document.createRange();
		range.setStart(text, 0);
		range.setEnd(text, 5);
		const selection = window.getSelection();
		if (!selection) throw new Error('Missing selection');
		selection.removeAllRanges();
		selection.addRange(range);
		document.dispatchEvent(new Event('selectionchange'));
		await settle();

		button('Link').click();
		flushSync();
		const input = target.querySelector<HTMLInputElement>('input[name="link-url"]');
		const form = target.querySelector<HTMLFormElement>('form[aria-label="Edit link"]');
		if (!input || !form) throw new Error('Missing link editor');

		input.value = 'javascript:alert(1)';
		input.dispatchEvent(new Event('input', { bubbles: true }));
		form.dispatchEvent(new SubmitEvent('submit', { bubbles: true, cancelable: true }));
		flushSync();
		expect(target.textContent).toContain('Enter a valid http, https, or mailto link.');
		expect(target.innerHTML).not.toContain('href=');

		input.value = 'example.com';
		input.dispatchEvent(new Event('input', { bubbles: true }));
		form.dispatchEvent(new SubmitEvent('submit', { bubbles: true, cancelable: true }));
		await settle();
		expect(target.innerHTML).toContain('href="https://example.com"');

		button('Link').click();
		await settle();
		formButton('Remove').click();
		await settle();
		expect(target.innerHTML).not.toContain('href=');
	});
});
