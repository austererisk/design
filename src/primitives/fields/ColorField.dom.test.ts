// @vitest-environment jsdom
import { flushSync, mount, unmount } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ColorField from './ColorField.svelte';

const target = document.createElement('div');
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
});

describe('ColorField', () => {
	it('renders a native colour picker with a normalized value', () => {
		const onchange = vi.fn();
		mounted = mount(ColorField, {
			target,
			props: { name: 'team-color', value: '#ABC', 'aria-label': 'Team colour', onchange }
		}) as Record<string, unknown>;
		flushSync();

		const input = target.querySelector<HTMLInputElement>('input[type="color"]');
		expect(input?.value).toBe('#aabbcc');
		expect(target.querySelector<HTMLInputElement>('input[type="hidden"]')?.value).toBe(
			'#aabbcc'
		);
		expect(
			target.querySelector<HTMLInputElement>('input[type="hidden"]')?.getAttribute("autocomplete")
		).toBe("off");
		expect(target.textContent).toContain('#aabbcc');

		input!.value = '#0f766e';
		input!.dispatchEvent(new Event('change', { bubbles: true }));
		flushSync();

		expect(onchange).toHaveBeenCalledWith('#0f766e');
	});

	it('uses the placeholder for an empty value and exposes errors accessibly', () => {
		mounted = mount(ColorField, {
			target,
			props: {
				name: 'team-color',
				value: '',
				placeholder: '#2563eb',
				'aria-label': 'Team colour',
				error: 'Choose a valid colour.'
			}
		}) as Record<string, unknown>;
		flushSync();

		const input = target.querySelector<HTMLInputElement>('input[type="color"]');
		expect(input?.value).toBe('#2563eb');
		expect(input?.getAttribute('aria-invalid')).toBe('true');
		expect(input?.getAttribute('aria-describedby')).toBe('team-color-error');
		expect(target.textContent).toContain('#2563eb');
		expect(target.textContent).toContain('Choose a valid colour.');
	});
});
