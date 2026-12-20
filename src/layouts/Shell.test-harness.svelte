<script lang="ts">
	import Shell from './Shell.svelte';

	let { onClose = () => {} }: { onClose?: () => void } = $props();
	let open = $state(false);
	let opener = $state<HTMLButtonElement | null>(null);
</script>

<button bind:this={opener} type="button" onclick={() => (open = true)}>Open section</button>
<Shell
	variant="dashboard"
	secondaryId="test-secondary"
	secondaryOpen={open}
	secondaryOnClose={() => {
		open = false;
		onClose();
	}}
>
	{#snippet header()}<span>Header</span>{/snippet}
	{#snippet secondary()}
		<a href="#first">First</a>
		<button type="button">Second</button>
	{/snippet}
	{#snippet mobileNav()}<nav><button type="button">Mobile</button></nav>{/snippet}
	{#snippet main()}<p>Main</p>{/snippet}
</Shell>
