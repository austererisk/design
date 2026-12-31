// @vitest-environment jsdom
import { flushSync, mount, unmount } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ContextSwitcherHarness from "./ContextSwitcher.test-harness.svelte";
import contextSwitcherSource from "./ContextSwitcher.svelte?raw";

const originalAnimate = Element.prototype.animate;
const target = document.createElement("div");
document.body.append(target);
let mounted: Record<string, unknown> | null = null;

const items = [
	{ id: "team-a", label: "Crew A", description: "Main crew" },
	{ id: "team-b", label: "Crew B", description: "Second crew" },
	{ id: "team-c", label: "Crew C", disabled: true },
];

async function flush(): Promise<void> {
	flushSync();
	await Promise.resolve();
	await Promise.resolve();
	flushSync();
}

beforeEach(() => {
	Element.prototype.animate = vi.fn(() => ({
		onfinish: null,
		cancel: vi.fn(),
		effect: null,
	})) as unknown as typeof Element.prototype.animate;
});

afterEach(() => {
	Element.prototype.animate = originalAnimate;
	if (mounted) unmount(mounted);
	mounted = null;
	target.replaceChildren();
});

describe("ContextSwitcher", () => {
	it("shows the active context and lists alternatives with leading content", async () => {
		const onSelect = vi.fn();
		mounted = mount(ContextSwitcherHarness, {
			target,
			props: { items, activeId: "team-a", open: true, onSelect },
		});
		flushSync();
		await flush();

		const trigger = target.querySelector<HTMLButtonElement>("button.context-switcher-trigger");
		expect(trigger).not.toBeNull();
		expect(trigger?.getAttribute("aria-label")).toBe("Switch context");
		expect(trigger?.textContent).toContain("Crew A");
		expect(trigger?.textContent).toContain("Main crew");
		expect(trigger?.querySelector(".test-leading")?.textContent).toBe("C");
		expect(trigger?.querySelector(".context-switcher-indicator svg")).not.toBeNull();

		const menuItems = [...document.querySelectorAll<HTMLElement>('[role="menuitem"]')];
		expect(menuItems).toHaveLength(2);
		expect(menuItems[0]?.textContent).toContain("Crew B");
		expect(menuItems[0]?.textContent).toContain("Second crew");
		expect(menuItems[0]?.querySelector(".test-leading")?.getAttribute("data-id")).toBe("team-b");
		expect(menuItems[0]?.textContent).not.toContain("Crew A");

		expect(menuItems[1]?.getAttribute("aria-disabled")).toBe("true");
		expect(menuItems[1]?.hasAttribute("data-disabled")).toBe(true);
		menuItems[1]?.click();
		await flush();
		expect(onSelect).not.toHaveBeenCalled();

		menuItems[0]?.click();
		await flush();
		expect(onSelect).toHaveBeenCalledWith({
			id: "team-b",
			label: "Crew B",
			description: "Second crew",
		});
	});

	it("marks a trigger summary that has no description for centering", () => {
		mounted = mount(ContextSwitcherHarness, {
			target,
			props: {
				items: [
					{ id: "team-a", label: "Crew A" },
					{ id: "team-b", label: "Crew B" },
				],
				activeId: "team-a",
			},
		});
		flushSync();

		const summary = target.querySelector(
			".context-switcher-summary[data-kind='trigger']",
		);
		expect(summary?.getAttribute("data-has-description")).toBe("false");
		expect(contextSwitcherSource).toMatch(
			/\.context-switcher-summary\[data-kind='trigger'\]\s*\{\s*align-items:\s*center;/,
		);
		expect(contextSwitcherSource).toMatch(
			/\.context-switcher-summary\[data-kind='trigger'\]\[data-has-description='true'\]\s*\{\s*align-items:\s*stretch;/,
		);
		expect(
			summary?.querySelector(".context-switcher-copy")?.textContent?.trim(),
		).toBe("Crew A");
	});

	it("renders a static summary when only one context exists", () => {
		mounted = mount(ContextSwitcherHarness, {
			target,
			props: { items: [items[0]!], activeId: "team-a" },
		});
		flushSync();

		expect(target.querySelector("button.context-switcher-trigger")).toBeNull();
		const summary = target.querySelector(".context-switcher-static");
		expect(summary?.textContent).toContain("Crew A");
		expect(summary?.textContent).toContain("Main crew");
		expect(target.querySelector(".context-switcher-indicator")).toBeNull();
	});
});
