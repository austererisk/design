<script lang="ts">
	import Dialog from '../components/Dialog.svelte';
	import DialogActions from '../components/DialogActions.svelte';
	import MenuContent from '../components/MenuContent.svelte';
	import MenuItem from '../components/MenuItem.svelte';
	import MenuRoot from '../components/MenuRoot.svelte';
	import MenuTrigger from '../components/MenuTrigger.svelte';
	import Tabs from '../components/Tabs.svelte';

	let dialogOpen = $state(false);
	let tab = $state('profile');

	const tabItems = [
		{ value: 'profile', label: 'Profile' },
		{ value: 'settings', label: 'Settings' }
	];
</script>

<main class="p-strip">
	<div class="row">
		<h1>Design primitives</h1>
		<p>Vanilla Framework markup with headless interaction behavior.</p>

		<div class="u-vertically-center">
			<button type="button" class="p-button" onclick={() => (dialogOpen = true)}>
				Open dialog
			</button>

			<MenuRoot>
				<MenuTrigger class="p-button--base">Actions</MenuTrigger>
				<MenuContent>
					<MenuItem onSelect={() => (dialogOpen = true)}>Open dialog</MenuItem>
					<MenuItem disabled>Disabled item</MenuItem>
				</MenuContent>
			</MenuRoot>
		</div>

		<Tabs items={tabItems} value={tab} label="Demo tabs" onValueChange={(value) => (tab = value)}>
			{#snippet content(item)}
				<p>{item.label} content</p>
			{/snippet}
		</Tabs>
	</div>
</main>

<Dialog bind:open={dialogOpen} title="Example dialog" description="Vanilla modal markup.">
	<p>Dialog body.</p>
	<DialogActions>
		<button type="button" class="p-button" onclick={() => (dialogOpen = false)}>Close</button>
	</DialogActions>
</Dialog>
