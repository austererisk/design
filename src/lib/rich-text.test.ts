import { describe, expect, it } from 'vitest';
import { normalizeLinkHref } from './rich-text.js';

describe('normalizeLinkHref', () => {
	it('keeps safe http, https, and mailto links', () => {
		expect(normalizeLinkHref('https://example.com/page')).toBe('https://example.com/page');
		expect(normalizeLinkHref('http://example.com')).toBe('http://example.com');
		expect(normalizeLinkHref('mailto:team@example.com')).toBe('mailto:team@example.com');
	});

	it('adds https to a bare domain', () => {
		expect(normalizeLinkHref('example.com/page')).toBe('https://example.com/page');
	});

	it('rejects unsafe, empty, and malformed links', () => {
		expect(normalizeLinkHref('javascript:alert(1)')).toBeNull();
		expect(normalizeLinkHref('data:text/html,hi')).toBeNull();
		expect(normalizeLinkHref('')).toBeNull();
		expect(normalizeLinkHref('not a link')).toBeNull();
	});
});
