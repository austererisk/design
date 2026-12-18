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

function isDisabled(element: HTMLElement): boolean {
	if (element.hasAttribute('disabled')) return true;
	if ('disabled' in element && (element as HTMLButtonElement).disabled) return true;
	try {
		return element.matches(':disabled');
	} catch {
		return false;
	}
}

function hasStyleHidden(node: HTMLElement): boolean {
	if (node.hidden) return true;
	if (node.style?.display === 'none' || node.style?.visibility === 'hidden') return true;
	if (typeof getComputedStyle !== 'function') return false;
	try {
		const style = getComputedStyle(node);
		return style.display === 'none' || style.visibility === 'hidden';
	} catch {
		return false;
	}
}

function isInertOrDisabledAncestor(element: HTMLElement): boolean {
	let node: HTMLElement | null = element.parentElement;
	while (node) {
		if (node.hasAttribute('inert') || hasStyleHidden(node) || isDisabled(node)) return true;
		node = node.parentElement;
	}
	return false;
}

function isVisibleControl(element: HTMLElement): boolean {
	if (element.hasAttribute('inert') || isDisabled(element) || hasStyleHidden(element)) {
		return false;
	}
	return !isInertOrDisabledAncestor(element);
}

function focusableElements(container: HTMLElement): HTMLElement[] {
	return [...container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)].filter(
		(element) => element.tabIndex >= 0 && isVisibleControl(element)
	);
}

export function trapTabKey(event: KeyboardEvent, container: HTMLElement): void {
	if (event.key !== 'Tab') return;
	if (event.ctrlKey || event.metaKey || event.altKey) return;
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
