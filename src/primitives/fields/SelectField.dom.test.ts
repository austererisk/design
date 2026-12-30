// @vitest-environment jsdom
import { flushSync, mount, unmount, type Component } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import SelectField from './SelectField.svelte';

type SingleSelectProps = {
	items: { value: string; label: string }[];
	name: string;
	value: string;
	autocomplete?: 'off' | 'country';
};
const SingleSelect = SelectField as unknown as Component<SingleSelectProps>;

const target = document.createElement('div');
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

const items = [
	{ value: 'au', label: 'Australia' },
	{ value: 'nz', label: 'New Zealand' }
];

afterEach(() => {
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
});

describe('SelectField autocomplete', () => {
	it('defaults hidden input autocomplete to off', () => {
		mounted = mount(SingleSelect, {
			target,
			props: { items, name: 'country', value: 'au' }
		}) as Record<string, unknown>;
		flushSync();

		const input = target.querySelector<HTMLInputElement>('input[name="country"]');
		expect(input?.getAttribute('autocomplete')).toBe('off');
	});

	it('forwards an explicit autocomplete token', () => {
		mounted = mount(SingleSelect, {
			target,
			props: { items, name: 'country', value: 'au', autocomplete: 'country' }
		}) as Record<string, unknown>;
		flushSync();

		const input = target.querySelector<HTMLInputElement>('input[name="country"]');
		expect(input?.getAttribute('autocomplete')).toBe('country');
	});
});
