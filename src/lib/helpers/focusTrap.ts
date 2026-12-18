/**
 * Keyboard focus containment for non-modal drawers.
 * A native modal would make surrounding shell chrome inert.
 */
export function nextTabIndex(current: number, count: number, shift: boolean): number {
	if (count <= 0) return -1;
	if (shift) return current <= 0 ? count - 1 : current - 1;
	return current >= count - 1 ? 0 : current + 1;
}

const FOCUSABLE_SELECTOR = [
	'a[href]',
	'button:not([disabled])',
	'input:not([disabled])',
	'select:not([disabled])',
	'textarea:not([disabled])',
	'[tabindex]:not([tabindex="-1"])'
].join(',');

function focusableElements(container: HTMLElement): HTMLElement[] {
	return [...container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)].filter(
		(element) => !element.hasAttribute('disabled') && element.tabIndex >= 0
	);
}

export function trapTabKey(event: KeyboardEvent, container: HTMLElement): void {
	if (event.key !== 'Tab') return;
	const elements = focusableElements(container);
	if (elements.length === 0) {
		event.preventDefault();
		return;
	}

	const current = elements.indexOf(document.activeElement as HTMLElement);
	const next = nextTabIndex(current, elements.length, event.shiftKey);
	event.preventDefault();
	elements[next]?.focus();
}
