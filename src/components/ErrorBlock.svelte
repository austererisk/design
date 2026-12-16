<script lang="ts">
	import MessageBlock from "../primitives/MessageBlock.svelte";
	import Center from "../primitives/Center.svelte";
	import Button from "../primitives/buttons/Button.svelte";
	import type { Snippet } from "svelte";

	type Props = {
		error?: Error | undefined;
		status?: number | undefined;
		message?: string | undefined;
		backUrl?: string | undefined;
		reset?: (() => void) | undefined;
		homeUrl?: string | undefined;
		actions?: Snippet | undefined;
	};

	const {
		error,
		status,
		message,
		backUrl = "/",
		reset,
		homeUrl = "/",
		actions,
	}: Props = $props();

	const derivedError = $derived(
		error
			? { title: error.name, message: error.message }
			: {
					title: status ? String(status) : "Error",
					message: message ?? "An error occurred",
				},
	);
</script>

{#snippet action()}
	<Button label="Go Back" variant="text" severity="error" href={backUrl} />

	{#if reset}
		<Button label="Try Again" variant="text" severity="error" onclick={reset} />
	{/if}

	<Button label="Home" variant="text" severity="error" href={homeUrl} />
{/snippet}

<Center>
	<div class={["error-block-wrapper"]}>
		<MessageBlock
			fullWidth
			severity="error"
			title={derivedError.title}
			message={derivedError.message}
			action={actions ? actions : action}
		/>
	</div>
</Center>

<style>
	.error-block-wrapper {
		width: 100%;
		max-width: 350px;
	}
</style>
