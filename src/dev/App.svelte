<script lang="ts">
	import Button from '../components/Button.svelte';
	import Checkbox from '../components/Checkbox.svelte';
	import Dialog from '../components/Dialog.svelte';
	import DialogActions from '../components/DialogActions.svelte';
	import DialogClose from '../components/DialogClose.svelte';
	import Field from '../components/Field.svelte';
	import Input from '../components/Input.svelte';
	import MenuContent from '../components/MenuContent.svelte';
	import MenuItem from '../components/MenuItem.svelte';
	import MenuRoot from '../components/MenuRoot.svelte';
	import MenuSeparator from '../components/MenuSeparator.svelte';
	import MenuTrigger from '../components/MenuTrigger.svelte';
	import PinInput from '../components/PinInput.svelte';
	import SegmentedControl from '../components/SegmentedControl.svelte';
	import Select from '../components/Select.svelte';
	import Sheet from '../components/Sheet.svelte';
	import Table from '../components/Table.svelte';
	import Tabs from '../components/Tabs.svelte';
	import Textarea from '../components/Textarea.svelte';

	let scheme = $state<'light' | 'dark'>('light');
	let dialogOpen = $state(false);
	let sheetOpen = $state(false);
	let name = $state('');
	let notes = $state('');
	let pin = $state('');
	let enabled = $state(false);
	let access = $state('edit');
	let tab = $state('profile');

	const accessItems = [
		{ value: 'read', label: 'Read' },
		{ value: 'edit', label: 'Edit' },
		{ value: 'admin', label: 'Admin' }
	];

	const tabItems = [
		{ value: 'profile', label: 'Profile' },
		{ value: 'settings', label: 'Settings' }
	];

	$effect(() => {
		document.documentElement.dataset.mantineColorScheme = scheme;
	});

	const appearance = [
		{ value: 'light', label: 'Light' },
		{ value: 'dark', label: 'Dark' }
	];
</script>

<main class="page">
	<header class="header">
		<div>
			<p class="eyebrow">@austererisk/design</p>
			<h1>Primitive playground</h1>
		</div>
		<SegmentedControl
			items={appearance}
			value={scheme}
			label="Color scheme"
			onValueChange={(value) => (scheme = value as 'light' | 'dark')}
		/>
	</header>

	<section class="card">
		<div class="row">
			<Button variant="primary" onclick={() => (dialogOpen = true)}>Open dialog</Button>
			<Button onclick={() => (sheetOpen = true)}>Open sheet</Button>
			<Button>Default button</Button>
			<Button variant="destructive">Delete</Button>
			<Button disabled>Disabled</Button>
		</div>

		<div class="row">
			<MenuRoot>
				<MenuTrigger class="menu-trigger">Actions</MenuTrigger>
				<MenuContent align="start">
					<MenuItem active onSelect={() => {}}>Current item</MenuItem>
					<MenuItem onSelect={() => {}}>Another item</MenuItem>
					<MenuSeparator />
					<MenuItem destructive onSelect={() => {}}>Delete</MenuItem>
				</MenuContent>
			</MenuRoot>
		</div>

		<Field label="Name">
			<Input bind:value={name} placeholder="Ada Lovelace" />
		</Field>

		<Field label="Notes">
			<Textarea bind:value={notes} rows={3} placeholder="Write a note" />
		</Field>

		<Field label="PIN">
			<PinInput bind:value={pin} maxlength={4} />
		</Field>

		<Checkbox bind:checked={enabled} label="Enable notifications" />

		<Select items={accessItems} bind:value={access} label="Access" />

		<Tabs items={tabItems} value={tab} label="Example tabs" onValueChange={(value) => (tab = value)}>
			{#snippet content(item)}
				<p>
					{item.value === 'profile'
						? 'The app owns the content for each tab.'
						: 'Tabs only provide the shared shell and styles.'}
				</p>
			{/snippet}
		</Tabs>

		<Table label="Example records">
			<thead>
				<tr>
					<th scope="col" data-name-column>Name</th>
					<th scope="col">Status</th>
				</tr>
			</thead>
			<tbody>
				<tr data-selected>
					<td data-name-column>Bridge inspection</td>
					<td>Open</td>
				</tr>
				<tr>
					<td data-name-column>Culvert survey</td>
					<td>Closed</td>
				</tr>
			</tbody>
		</Table>
	</section>
</main>

<Sheet
	bind:open={sheetOpen}
	title="Example sheet"
	description="The package owns the side sheet; the app owns the content."
>
	<form
		class="stack"
		onsubmit={(event) => {
			event.preventDefault();
			sheetOpen = false;
		}}
	>
		<Field label="Name">
			<Input bind:value={name} />
		</Field>
		<DialogActions>
			<Button onclick={() => (sheetOpen = false)}>Cancel</Button>
			<Button type="submit" variant="primary">Save</Button>
		</DialogActions>
	</form>
</Sheet>

<Dialog
	bind:open={dialogOpen}
	title="Example dialog"
	description="The package owns the shell; the app owns the form."
>
	<form
		class="stack"
		onsubmit={(event) => {
			event.preventDefault();
			dialogOpen = false;
		}}
	>
		<Field label="Name">
			<Input bind:value={name} />
		</Field>
		<DialogActions>
			<DialogClose>
				{#snippet children({ props })}
					<Button {...props}>Cancel</Button>
				{/snippet}
			</DialogClose>
			<Button type="submit" variant="primary">Save</Button>
		</DialogActions>
	</form>
</Dialog>

<style>
	.page {
		display: grid;
		gap: var(--mantine-spacing-lg);
		max-width: 56rem;
		margin: 0 auto;
		padding: var(--mantine-spacing-xl);
	}

	.header,
	.row {
		display: flex;
		align-items: center;
		gap: var(--mantine-spacing-md);
	}

	.header {
		justify-content: space-between;
	}

	.eyebrow {
		color: var(--mantine-color-dimmed);
		font-size: var(--mantine-font-size-xs);
		font-weight: var(--mantine-font-weight-medium);
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.card {
		display: grid;
		gap: var(--mantine-spacing-lg);
		padding: var(--mantine-spacing-lg);
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-body);
	}

	.row {
		flex-wrap: wrap;
	}

	:global(.menu-trigger) {
		min-height: var(--control-height);
		padding: 0 var(--mantine-spacing-sm);
		border: 1px solid var(--mantine-color-default-border);
		border-radius: var(--mantine-radius-default);
		background: var(--mantine-color-default);
		color: var(--mantine-color-default-color);
	}

	.stack {
		display: flex;
		flex-direction: column;
		gap: var(--mantine-spacing-md);
	}
</style>
