import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import IconUser from "@tabler/icons-svelte-runes/icons/user";
import DataList from "./DataList.svelte";
import DataListTestComponent from "./DataList.test-component.svelte";

describe("DataList", () => {
	it("renders properties with labels, token props, icons, links and components", () => {
		const { body } = render(DataList, {
			props: {
				"aria-label": "Records",
				items: [
					{
						id: "record-a",
						properties: [
							{
								value: "Alpha",
								weight: "semibold",
								size: "md",
								color: "success"
							},
							{
								label: "Lead",
								value: "Sam",
								icon: IconUser
							},
							{
								label: "Status",
								value: "Complete",
								color: "success",
								href: "/records/alpha"
							},
							{
								label: "Custom",
								value: "Value",
								component: DataListTestComponent,
								componentProps: { suffix: "!" }
							}
						]
					}
				]
			}
		});

		expect(body).toContain('aria-label="Records"');
		expect(body).toContain("Alpha");
		expect(body).toContain('data-weight="semibold"');
		expect(body).toContain('data-size="md"');
		expect(body).toContain('data-color="success"');
		expect(body).toContain("Lead");
		expect(body).toContain("<svg");
		expect(body).toContain('href="/records/alpha"');
		expect(body).toContain('data-custom-value="true"');
		expect(body).toContain("Value!");
	});

	it("renders item links and trailing actions", () => {
		const { body } = render(DataList, {
			props: {
				items: [
					{
						id: "linked",
						href: "/collections/tasks",
						properties: [{ value: "Tasks", size: "md" }]
					},
					{
						id: "action",
						properties: [{ value: "Projects", size: "md" }],
						action: {
							component: DataListTestComponent,
							componentProps: { suffix: "!" }
						}
					}
				]
			}
		});

		expect(body).toContain('class="data-list-item-link');
		expect(body).toContain('href="/collections/tasks"');
		expect(body).toContain("data-list-action");
		expect(body).toContain('data-custom-value="true"');
	});

	it("rejects items with both href and action", () => {
		expect(() => {
			void render(DataList, {
				props: {
					items: [
						{
							id: "invalid",
							href: "/collections/tasks",
							properties: [],
							action: { component: DataListTestComponent }
						} as never
					]
				}
			}).body;
		}).toThrow(/both href and action/);
	});

	it("renders active and empty states without inventing values", () => {
		const { body } = render(DataList, {
			props: {
				items: [
					{
						id: "record-a",
						active: true,
						properties: [{ label: "Note", value: null }]
					}
				]
			}
		});

		expect(body).toContain('data-active="true"');
		expect(body).toContain("Note");
		expect(body).toContain("data-list-text");
	});
});
