import type { NodeJSON } from 'prosekit/core';

/** ProseMirror document JSON accepted and returned by RichTextEditor. */
export type RichTextContent = NodeJSON;

const ALLOWED_LINK_PROTOCOLS = new Set(['http:', 'https:', 'mailto:']);

/**
 * Return a safe link href, or null when the value is not an http, https, or
 * mailto link. Values without a scheme get `https://`.
 */
export function normalizeLinkHref(value: string): string | null {
	const trimmed = value.trim();
	if (!trimmed || /\s/.test(trimmed)) return null;
	const candidate = /^[a-z][a-z\d+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
	try {
		const url = new URL(candidate);
		if (!ALLOWED_LINK_PROTOCOLS.has(url.protocol)) return null;
	} catch {
		return null;
	}
	return candidate;
}
