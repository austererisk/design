<script lang="ts">
	import DocsPageHeader from "./DocsPageHeader.svelte";
	import PageWrapper from "./DocsPageWrapper.svelte";
	import Table from "../../primitives/table/Table.svelte";
	import TableHead from "../../primitives/table/TableHead.svelte";
	import TableHeader from "../../primitives/table/TableHeader.svelte";
	import TableBody from "../../primitives/table/TableBody.svelte";
	import TableRow from "../../primitives/table/TableRow.svelte";
	import TableCell from "../../primitives/table/TableCell.svelte";
	import PrintButton from "../../primitives/buttons/PrintButton.svelte";

	type EquipmentEntry = {
		item: {
			name: string;
			notes?: string | undefined;
		};
		quantity: number;
	};

	type Props = {
		title: string;
		equipment: readonly EquipmentEntry[];
	};

	const { title, equipment }: Props = $props();
</script>

<PageWrapper>
	<DocsPageHeader {title} />
	<div class="equipment-table">
		<Table border>
			<TableHead>
				<TableRow>
					<TableHeader class="check-cell" aria-label="Check">☐</TableHeader>
					<TableHeader>Item</TableHeader>
					<TableHeader class="quantity-cell">Quantity</TableHeader>
					<TableHeader class="notes-cell">Notes</TableHeader>
				</TableRow>
			</TableHead>
			<TableBody>
				{#each equipment as entry (entry.item.name)}
					<TableRow>
						<TableCell></TableCell>
						<TableCell>{entry.item.name}</TableCell>
						<TableCell class="quantity-cell">{entry.quantity}</TableCell>
						<TableCell class="notes-cell">{entry.item.notes ?? ""}</TableCell>
					</TableRow>
				{/each}
			</TableBody>
		</Table>
	</div>
	<PrintButton {title} />
</PageWrapper>

<style>
	.equipment-table :global(.notes-cell) {
		white-space: normal;
	}

	.equipment-table :global(.quantity-cell) {
		text-align: center;
	}
</style>
