// @vitest-environment jsdom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ShellHarness from './Shell.test-harness.svelte';
import ShellBindableHarness from './Shell.bindable.test-harness.svelte';

const target = document.createElement('div');
document.body.append(target);
let mounted: Record<string, unknown> | null = null;
let dialogOpener: HTMLElement | null = null;

async function flush(): Promise<void> {
	flushSync();
	await Promise.resolve();
	await Promise.resolve();
}

beforeEach(() => {
	window.matchMedia = vi.fn().mockImplementation((query: string) => ({
		matches: true,
		media: query,
		onchange: null,
		addListener: vi.fn(),
		removeListener: vi.fn(),
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
		dispatchEvent: vi.fn()
	})) as unknown as typeof window.matchMedia;
	HTMLDialogElement.prototype.showModal = function () {
		dialogOpener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		this.setAttribute('open', '');
	};
	HTMLDialogElement.prototype.close = function () {
		this.removeAttribute('open');
		const opener = dialogOpener;
		dialogOpener = null;
		opener?.focus();
	};
});

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	dialogOpener = null;
	target.replaceChildren();
});

describe('Shell mobile secondary modal', () => {
	it('opens as a modal, focuses the first action, and closes on cancel', async () => {
		const onClose = vi.fn();
		mounted = mount(ShellHarness, {
			target,
			props: { onClose }
		}) as Record<string, unknown>;
		flushSync();

		const opener = target.querySelector<HTMLButtonElement>('button')!;
		opener.focus();
		opener.click();
		await flush();

		const dialog = target.querySelector<HTMLDialogElement>('#test-secondary')!;
		expect(dialog.tagName).toBe('DIALOG');
		expect(dialog.hasAttribute('open')).toBe(true);
		expect(document.activeElement?.textContent).toBe('First');

		dialog.dispatchEvent(new Event('cancel', { bubbles: true, cancelable: true }));
		await flush();

		expect(onClose).toHaveBeenCalledOnce();
		expect(dialog.hasAttribute('open')).toBe(false);
		expect(document.activeElement).toBe(opener);
	});

	it('closes on cancel through bindable state when no callback is provided', async () => {
		mounted = mount(ShellBindableHarness, { target }) as Record<string, unknown>;
		flushSync();

		const opener = target.querySelector<HTMLButtonElement>('button')!;
		opener.focus();
		opener.click();
		await flush();

		const dialog = target.querySelector<HTMLDialogElement>('#test-secondary')!;
		expect(dialog.hasAttribute('open')).toBe(true);

		dialog.dispatchEvent(new Event('cancel', { bubbles: true, cancelable: true }));
		await flush();

		expect(dialog.hasAttribute('open')).toBe(false);
		expect(document.activeElement).toBe(opener);
	});

	it('closes from the modal close button', async () => {
		const onClose = vi.fn();
		mounted = mount(ShellHarness, {
			target,
			props: { onClose }
		}) as Record<string, unknown>;
		flushSync();

		const opener = target.querySelector<HTMLButtonElement>('button')!;
		opener.focus();
		opener.click();
		await flush();

		const closeButton = target.querySelector<HTMLButtonElement>(
			'button[aria-label="Close Section menu"]'
		);
		expect(closeButton).not.toBeNull();
		closeButton?.click();
		await flush();

		expect(onClose).toHaveBeenCalledOnce();
		expect(target.querySelector<HTMLDialogElement>('#test-secondary')?.hasAttribute('open')).toBe(
			false
		);
		expect(document.activeElement).toBe(opener);
	});

	it('keeps the desktop secondary column outside the mobile modal', async () => {
		window.matchMedia = vi.fn().mockImplementation((query: string) => ({
			matches: false,
			media: query,
			onchange: null,
			addListener: vi.fn(),
			removeListener: vi.fn(),
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			dispatchEvent: vi.fn()
		})) as unknown as typeof window.matchMedia;
		mounted = mount(ShellHarness, { target }) as Record<string, unknown>;
		flushSync();

		const panel = target.querySelector<HTMLElement>('#test-secondary')!;
		expect(panel.tagName).toBe('ASIDE');
		expect(panel.getAttribute('data-region')).toBe('secondary');
	});
});
