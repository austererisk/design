// @vitest-environment jsdom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ShellHarness from './Shell.test-harness.svelte';
import ShellBindableHarness from './Shell.bindable.test-harness.svelte';

const target = document.createElement('div');
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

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
});

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
});

describe('Shell mobile secondary pane', () => {
	it('traps focus, closes on Escape, and restores focus to the opener', async () => {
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

		const panel = target.querySelector<HTMLElement>('#test-secondary')!;
		expect(panel.hasAttribute('data-open')).toBe(true);
		expect(document.activeElement?.textContent).toBe('First');

		window.dispatchEvent(
			new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true })
		);
		expect(document.activeElement?.textContent).toBe('Second');

		window.dispatchEvent(
			new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true })
		);
		expect(document.activeElement?.textContent).toBe('First');

		window.dispatchEvent(
			new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
		);
		await flush();

		expect(onClose).toHaveBeenCalledOnce();
		expect(panel.hasAttribute('data-open')).toBe(false);
		expect(document.activeElement).toBe(opener);
	});

	it('closes on Escape through bindable state when no callback is provided', async () => {
		mounted = mount(ShellBindableHarness, { target }) as Record<string, unknown>;
		flushSync();

		const opener = target.querySelector<HTMLButtonElement>('button')!;
		opener.focus();
		opener.click();
		await flush();

		const panel = target.querySelector<HTMLElement>('#test-secondary')!;
		expect(panel.hasAttribute('data-open')).toBe(true);

		window.dispatchEvent(
			new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
		);
		await flush();

		expect(panel.hasAttribute('data-open')).toBe(false);
		expect(document.activeElement).toBe(opener);
	});
});
