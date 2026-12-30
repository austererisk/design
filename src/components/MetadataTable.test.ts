import { describe, expect, it } from "vitest";
import { render } from "svelte/server";
import MetadataTable from "./MetadataTable.svelte";

describe("MetadataTable", () => {
	it("renders multiple values under one key with severity colour", () => {
		const { body } = render(MetadataTable, {
			props: {
				items: [
					{
						label: "Relay",
						values: [
							{ value: "Public" },
							{ value: "connected", severity: "success" }
						]
					}
				]
			}
		});

		expect(body).toContain("Relay");
		expect(body).toContain("Public");
		expect(body).toContain("connected");
		expect(body).toContain('data-severity="success"');
	});

	it("keeps single value links", () => {
		const { body } = render(MetadataTable, {
			props: {
				items: [{ label: "Version", value: "0.0.1" }, { label: "Site", value: "Docs", href: "/docs" }]
			}
		});

		expect(body).toContain("Version");
		expect(body).toContain("0.0.1");
		expect(body).toContain('href="/docs"');
	});
});
