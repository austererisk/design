<script lang="ts">
	import Shell from '../layouts/Shell.svelte';
	import Button from '../primitives/buttons/Button.svelte';
	import Card from '../primitives/card/Card.svelte';
	import CheckBox from '../primitives/CheckBox.svelte';
	import SelectField from '../primitives/fields/SelectField.svelte';
	import Table from '../primitives/table/Table.svelte';
	import TableBody from '../primitives/table/TableBody.svelte';
	import TableCell from '../primitives/table/TableCell.svelte';
	import TableHead from '../primitives/table/TableHead.svelte';
	import TableHeader from '../primitives/table/TableHeader.svelte';
	import TableRow from '../primitives/table/TableRow.svelte';
	import TextField from '../primitives/fields/TextField.svelte';
	import PageHeader from '../components/PageHeader.svelte';
	import DataList from '../components/DataList.svelte';
	import IconUser from '@tabler/icons-svelte-runes/icons/user';

	let name = $state('');
	let role = $state('member');
	let checked = $state(true);
	const roleItems = [
		{ value: 'admin', label: 'Admin' },
		{ value: 'member', label: 'Member' }
	];
</script>

<Shell variant="dashboard">
	{#snippet header()}
		<div class="demo-bar">@austererisk/design</div>
	{/snippet}
	{#snippet sidebar()}
		<nav class="demo-nav">
			<a href="#overview">Overview</a>
			<a href="#table">Table</a>
			<a href="#datalist">DataList</a>
		</nav>
	{/snippet}
	{#snippet main()}
		<div class="demo-page">
			<PageHeader title="Design playground" description="New package styles and primitives." />
			<form class="form-grid" onsubmit={(event) => event.preventDefault()}>
				<Card title="Card" description="A sample surface with a form.">
					<div class="v-stack-md">
						<label for="demo-name">Name</label>
						<TextField
							id="demo-name"
							name="name"
							value={name}
							oninput={(event) => (name = (event.target as HTMLInputElement).value)}
						/>
						<label for="demo-role">Role</label>
						<SelectField id="demo-role" items={roleItems} bind:value={role} />
						<CheckBox bind:checked labelText="Enabled" />
						<Button label="Save" variant="primary" />
					</div>
				</Card>
				<Card title="DataList">
					<DataList
						items={[
							{
								id: 'record-a',
								properties: [
									{ value: name || 'Ada', size: 'md', weight: 'semibold' },
									{ label: 'Role', value: role, icon: IconUser }
								]
							}
						]}
					/>
				</Card>
				<Card title="Table">
					<Table>
						<TableHead>
							<TableRow>
								<TableHeader grow>Name</TableHeader>
								<TableHeader>Role</TableHeader>
							</TableRow>
						</TableHead>
						<TableBody>
							<TableRow>
								<TableCell grow>{name || 'Ada'}</TableCell>
								<TableCell>{role}</TableCell>
							</TableRow>
						</TableBody>
					</Table>
				</Card>
			</form>
		</div>
	{/snippet}
</Shell>

<style>
	.demo-bar {
		display: flex;
		align-items: center;
		height: 100%;
		padding: 0 var(--spacing-md);
		font-weight: var(--font-weight-medium);
	}
	.demo-nav {
		display: flex;
		flex-direction: column;
		padding: var(--spacing-sm);
	}
	.demo-page {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-md);
		padding: var(--spacing-md);
	}
</style>
