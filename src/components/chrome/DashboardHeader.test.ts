import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import { createRawSnippet } from "svelte";
import DashboardHeader from "./DashboardHeader.svelte";

const children = createRawSnippet(() => ({ render: () => "Header content" }));

describe("DashboardHeader", () => {
	it("keeps the default inline-start padding", () => {
		const { body } = render(DashboardHeader, { props: { children } });
		expect(body).toContain('class="dashboard-header');
		expect(body).not.toContain('data-flush-start');
	});

	it("opts out of inline-start padding when flushStart is set", () => {
		const { body } = render(DashboardHeader, { props: { children, flushStart: true } });
		expect(body).toContain('data-flush-start="true"');
	});
});
